import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import { createWriteStream } from "node:fs";
import { createInterface } from "node:readline";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PARAMETERS } from "./parameters.js";

const DEFAULT_DEVICE_ADDRESS = "B0:A7:32:27:07:1A";
const DEFAULT_PARAMETER = "HardwareVersion";
const HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
const SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
const ATTRIBUTE_PATH = /(\/org\/bluez\/\S+)/;
const ATTRIBUTE_UUID = /\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/i;
const HEX_BYTE = /0x([0-9a-f]{2})/gi;
const HEX_DUMP_LINE = /(?:^|\s)((?:[0-9a-f]{2}\s+){0,15}[0-9a-f]{2})(?:\s*:\s*|\s{2,})/i;
const BLUETOOTH_ADDRESS = /[0-9a-f]{2}(?::[0-9a-f]{2}){5}/i;
const AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;

export function payloadFromLine(line: string): string | null {
    const dumpMatch = HEX_DUMP_LINE.exec(line);
    if (dumpMatch) {
        const bytes = dumpMatch[1].trim().split(/\s+/).map((hexByte) => Number.parseInt(hexByte, 16));
        return Buffer.from(bytes).toString("utf8");
    }

    const valueIndex = line.indexOf("Value:");
    const value = valueIndex < 0 ? line : line.substring(valueIndex + "Value:".length);
    const bytes: number[] = [];
    for (const match of value.matchAll(HEX_BYTE)) {
        bytes.push(Number.parseInt(match[1], 16));
    }
    if (bytes.length > 0) {
        return Buffer.from(bytes).toString("utf8");
    }
    return valueIndex < 0 ? null : value.trim();
}

export function parameterValuePattern(parameterName: string): RegExp {
    const escapedName = parameterName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(
        `"${escapedName}"\\s*:\\s*(?:"([^"]*)"|(-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?|true|false|null))`,
    );
}

export function parseJsonValue(value: string): unknown {
    if (value.length === 0) {
        return value;
    }
    try {
        return JSON.parse(value) as unknown;
    } catch {
        return value;
    }
}

export function jsonMessage(parameterName: string, value: unknown): string {
    return JSON.stringify([2, { [parameterName]: value }]) ?? "null";
}

class LineQueue {
    private readonly lines: string[] = [];
    private readonly waiters: Array<{
        resolve: (line: string | null) => void;
        timer: ReturnType<typeof setTimeout>;
    }> = [];

    offer(line: string): void {
        const waiter = this.waiters.shift();
        if (waiter) {
            clearTimeout(waiter.timer);
            waiter.resolve(line);
            return;
        }
        this.lines.push(line);
    }

    poll(timeoutMs: number): Promise<string | null> {
        const line = this.lines.shift();
        if (line !== undefined) {
            return Promise.resolve(line);
        }
        return new Promise((resolveLine) => {
            const waiter = {
                resolve: resolveLine,
                timer: setTimeout(() => {
                    const index = this.waiters.indexOf(waiter);
                    if (index >= 0) {
                        this.waiters.splice(index, 1);
                    }
                    resolveLine(null);
                }, Math.max(0, timeoutMs)),
            };
            this.waiters.push(waiter);
        });
    }
}

class Bluetoothctl {
    private readonly deviceAddress: string;
    private readonly process: ChildProcessWithoutNullStreams;
    private readonly log = createWriteStream("./output.log", { flags: "a" });
    private readonly output = new LineQueue();
    private readonly started: Promise<void>;
    private readonly exited: Promise<void>;
    private processError: Error | undefined;
    private inGattMenu = false;

    constructor(deviceAddress: string) {
        this.deviceAddress = deviceAddress;
        this.process = spawn("bluetoothctl", [], { stdio: ["pipe", "pipe", "pipe"] });
        this.started = new Promise<void>((resolveStart, rejectStart) => {
            this.process.once("spawn", () => resolveStart());
            this.process.once("error", (error) => {
                this.processError = error;
                rejectStart(new Error("Could not start bluetoothctl; install/enable BlueZ first."));
            });
        });
        this.exited = new Promise<void>((resolveExit) => {
            this.process.once("exit", () => resolveExit());
        });

        for (const stream of [this.process.stdout, this.process.stderr]) {
            const lines = createInterface({ input: stream });
            lines.on("line", (line) => {
                this.output.offer(line);
                this.log.write(`${line}\n`);
            });
        }
    }

    async send(command: string): Promise<void> {
        await this.started;
        if (this.processError) {
            throw new Error("bluetoothctl is no longer available.");
        }
        await new Promise<void>((resolveWrite, rejectWrite) => {
            this.process.stdin.write(`${command}\n`, (error) => {
                if (error) {
                    rejectWrite(error);
                } else {
                    resolveWrite();
                }
            });
        });
    }

    async connect(address: string, timeoutMs: number): Promise<void> {
        await this.send("scan on");
        console.log("Scanning for Bluetooth devices...");
        try {
            await this.awaitOutput(
                `discovery of ${address}`,
                (line) => line.toLowerCase().includes(address.toLowerCase()),
                timeoutMs,
            );
            console.log(`Device found: ${address}`);
        } finally {
            await this.send("scan off");
        }
        await this.send(`connect ${address}`);
        await this.awaitOutput(
            `connection to ${address}`,
            (line) => line.includes("Connection successful") || line.includes("Connected: yes"),
            timeoutMs,
        );
        console.log(`Device connected: ${address}`);
    }

    async enterGattMenu(): Promise<void> {
        await this.send("menu gatt");
        await this.awaitOutput("GATT menu", (line) => line.toLowerCase().includes("menu gatt:"), 5_000);
        this.inGattMenu = true;
    }

    async listAttributes(): Promise<Map<string, string>> {
        await this.send(`list-attributes ${this.deviceAddress}`);
        const lines: string[] = [];
        const deadline = Date.now() + 10_000;
        const quietPeriodMs = 2_000;
        let commandSeen = false;
        let handshakeCharacteristicSeen = false;
        let settingsCharacteristicSeen = false;

        while (true) {
            const remaining = deadline - Date.now();
            if (remaining <= 0) {
                if (commandSeen && handshakeCharacteristicSeen && settingsCharacteristicSeen) {
                    break;
                }
                throw new Error("Timed out waiting for list-attributes output.");
            }
            const bothCharacteristicsSeen = handshakeCharacteristicSeen && settingsCharacteristicSeen;
            const line = await this.output.poll(
                commandSeen && bothCharacteristicsSeen ? Math.min(remaining, quietPeriodMs) : remaining,
            );
            if (line === null) {
                if (commandSeen && bothCharacteristicsSeen) {
                    break;
                }
                throw new Error("Timed out waiting for list-attributes output.");
            }
            if (!commandSeen) {
                commandSeen = line.toLowerCase().includes(`list-attributes ${this.deviceAddress.toLowerCase()}`);
                continue;
            }

            lines.push(line);
            const lower = line.toLowerCase();
            handshakeCharacteristicSeen ||= lower.includes(HANDSHAKE_CHARACTERISTIC);
            settingsCharacteristicSeen ||= lower.includes(SETTINGS_CHARACTERISTIC);
        }

        const pathsByUuid = new Map<string, string>();
        let currentPath: string | null = null;
        for (const line of lines) {
            const pathMatch = ATTRIBUTE_PATH.exec(line);
            if (pathMatch) {
                currentPath = pathMatch[1];
            }
            const uuidMatch = ATTRIBUTE_UUID.exec(line);
            if (uuidMatch && currentPath !== null) {
                const uuid = uuidMatch[0].toLowerCase();
                if (!pathsByUuid.has(uuid)) {
                    pathsByUuid.set(uuid, currentPath);
                }
                currentPath = null;
            }
        }

        // console.log(`GATT attributes found: ${pathsByUuid.size}`);
        // for (const uuid of [HANDSHAKE_CHARACTERISTIC, SETTINGS_CHARACTERISTIC]) {
        //     console.log(`${uuid} -> ${pathsByUuid.get(uuid) ?? "not listed"}`);
        // }
        if (!pathsByUuid.has(HANDSHAKE_CHARACTERISTIC) || !pathsByUuid.has(SETTINGS_CHARACTERISTIC)) {
            const failure = lines.find((line) => {
                const lower = line.toLowerCase();
                return lower.includes("failed") || lower.includes("not connected");
            }) ?? "No matching GATT attributes were returned.";
            throw new Error(`BlueZ did not resolve both expected characteristics: ${failure}`);
        }
        return pathsByUuid;
    }

    async selectCharacteristic(uuid: string, attributes: Map<string, string>): Promise<void> {
        const path = attributes.get(uuid.toLowerCase());
        if (path === undefined) {
            throw new Error(`Characteristic ${uuid} was not present in list-attributes output.`);
        }
        await this.send(`select-attribute ${path}`);
        await this.send(`attribute-info ${path}`);
        await this.awaitOutput(
            `characteristic selection ${uuid}`,
            (line) => line.includes("UUID:") && line.includes(uuid),
            5_000,
        );
    }

    async writeJson(parameterName: string, value: unknown, writeType: string): Promise<void> {
        const json = jsonMessage(parameterName, value);
        const payload = [...Buffer.from(json, "utf8")]
            .map((byte) => `0x${byte.toString(16).padStart(2, "0")}`)
            .join(" ");
        // console.log(`Writing parameter ${parameterName} with value: ${JSON.stringify(value)}`);
        await this.send(`write "${payload}" 0 ${writeType}`);
        await this.awaitOutput("GATT write submission", (line) => line.includes("Attempting to write"), 5_000);
    }

    async awaitPayload(action: string, expected: RegExp, timeoutMs: number): Promise<string> {
        let match: string | undefined;
        let assembled = "";
        await this.awaitOutput(action, (line) => {
            let payload = payloadFromLine(line);
            if (payload === null) {
                if (expected.test(line)) {
                    match = line;
                    return true;
                }
                return false;
            }
            const payloadStart = payload.indexOf("[");
            if (payloadStart >= 0) {
                assembled = "";
                payload = payload.substring(payloadStart);
            }
            assembled += payload;
            if (expected.test(assembled)) {
                match = assembled;
                return true;
            }
            return false;
        }, timeoutMs);
        return match!;
    }

    async close(): Promise<void> {
        try {
            if (this.inGattMenu) {
                await this.send("back");
            }
            await this.send(`disconnect ${this.deviceAddress}`);
            const deadline = Date.now() + 2_000;
            while (Date.now() < deadline) {
                const line = await this.output.poll(deadline - Date.now());
                if (line !== null && line.toLowerCase().includes("disconnected")) {
                    break;
                }
            }
            await this.send("quit");
            this.process.stdin.end();
        } catch {
            // The process may already have exited.
        }

        const didExit = await Promise.race([
            this.exited.then(() => true),
            new Promise<boolean>((resolveTimeout) => {
                const timer = setTimeout(() => resolveTimeout(false), 2_000);
                this.exited.then(() => clearTimeout(timer));
            }),
        ]);
        if (!didExit) {
            this.process.kill();
        }
        this.log.end();
    }

    async awaitOutput(action: string, condition: (line: string) => boolean, timeoutMs: number): Promise<void> {
        const deadline = Date.now() + timeoutMs;
        while (true) {
            const remaining = deadline - Date.now();
            if (remaining <= 0) {
                throw new Error(`Timed out waiting for ${action}. Check the address, GATT support, and device state.`);
            }
            const line = await this.output.poll(remaining);
            if (line === null) {
                throw new Error(`Timed out waiting for ${action}. Check the address, GATT support, and device state.`);
            }
            if (line.includes("Failed to write:")) {
                throw new Error(`BlueZ rejected the GATT write: ${line.trim()}`);
            }
            if (condition(line)) {
                return;
            }
            const lower = line.toLowerCase();
            if (
                lower.includes("failed to connect") ||
                lower.includes("not available") ||
                lower.includes("not connected") ||
                lower.startsWith("failed")
            ) {
                throw new Error(`bluetoothctl reported an error while waiting for ${action}: ${line}`);
            }
        }
    }
}

async function main(args: string[]): Promise<void> {
    if (args.length > 3) {
        throw new Error("Usage: node saberController.ts [BLUETOOTH_ADDRESS] [parameter] [value]");
    }
    const deviceAddress = (args[0] ?? DEFAULT_DEVICE_ADDRESS).toUpperCase();
    if (!BLUETOOTH_ADDRESS.test(deviceAddress)) {
        throw new Error("Bluetooth address must use the form AA:BB:CC:DD:EE:FF");
    }
    const requestedParameterName = args[1] ?? DEFAULT_PARAMETER;
    const settingValue = args.length === 3 ? args[2] : null;
    const matchedParameter = PARAMETERS.find(
        ({ parameter }) => parameter.toLowerCase() === requestedParameterName.toLowerCase(),
    );
    if (!matchedParameter) {
        throw new Error(`Unsupported parameter: ${requestedParameterName}. See Parameters.md for the supported parameters.`);
    }
    const parameterName = matchedParameter.parameter;
    const parameterValue = parameterValuePattern(parameterName);

    const bluetooth = new Bluetoothctl(deviceAddress);
    try {
        await bluetooth.connect(deviceAddress, 30_000);
        await bluetooth.enterGattMenu();

        const attributes = await bluetooth.listAttributes();
        await bluetooth.selectCharacteristic(HANDSHAKE_CHARACTERISTIC, attributes);
        await bluetooth.writeJson("HandShake", "HelloDamien", "request");

        await bluetooth.selectCharacteristic(SETTINGS_CHARACTERISTIC, attributes);
        await bluetooth.writeJson("Authorize", "SaberOfDamien", "command");
        await bluetooth.send("read");
        const authorization = await bluetooth.awaitPayload("authorization response", AUTHORIZED, 10_000);
        if (!AUTHORIZED.test(authorization)) {
            throw new Error(`The device did not report Authorize=AccessAllowed: ${authorization}`);
        }
        console.log("Device authorized.");

        await bluetooth.send("notify on");
        await bluetooth.awaitOutput(
            "notification setup",
            (line) => line.includes("Notify started") || line.includes("Notifying: yes"),
            10_000,
        );

        const jsonSettingValue = settingValue === null ? "" : parseJsonValue(settingValue);
        console.log(`sending parameter ${parameterName}: ${settingValue}`);
        await bluetooth.writeJson(parameterName, jsonSettingValue, "command");
        const response = await bluetooth.awaitPayload(`${parameterName} response`, parameterValue, 15_000);
        const value = parameterValue.exec(response);
        if (!value) {
            throw new Error(`Could not find ${parameterName} in response: ${response}`);
        }
        console.log(`${parameterName}: ${value[1] ?? value[2]}`);
    } finally {
        await bluetooth.close();
    }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
    void main(process.argv.slice(2)).catch((error: unknown) => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    });
}
