import {createInterface} from "node:readline";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {PARAMETERS} from "./parameters.js";
import {Bluetoothctl} from "./bluetoothctl.js";

const HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
const SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
const BLUETOOTH_ADDRESS = /[0-9a-f]{2}(?::[0-9a-f]{2}){5}/i;
const AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;

function checkAndParseArgs(args: string[]): string {
    if (args.length !== 1) {
        throw new Error("Usage: node saberController.js <BLUETOOTH_ADDRESS>; provide <parameter> <value> on each stdin line");
    }
    const deviceAddress = args[0].toUpperCase();
    if (!BLUETOOTH_ADDRESS.test(deviceAddress)) {
        throw new Error("Bluetooth address must use the form AA:BB:CC:DD:EE:FF");
    }
    return deviceAddress;
}

function parseSettingLine(line: string): [parameterName: string, settingValue: string] | null {
    if (line.trim().length === 0) {
        return null;
    }
    const match = /^(\S+)\s+(.*)$/.exec(line);
    if (!match) {
        throw new Error("Expected each stdin line in the form <parameter> <value>");
    }
    const requestedParameterName = match[1];
    const matchedParameter = PARAMETERS.find(
        ({ parameter }) => parameter.toLowerCase() === requestedParameterName.toLowerCase(),
    );
    if (!matchedParameter) {
        throw new Error(`Unsupported parameter: ${requestedParameterName}. See Parameters.md for the supported parameters.`);
    }
    return [matchedParameter.parameter, match[2]];
}

async function initializeDeviceConnection(bluetooth: Bluetoothctl, deviceAddress: string): Promise<void> {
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
}

async function wait(time: number) {
  await new Promise((resolve) => setTimeout(resolve, time));
}

async function sendParameterToDevice(bluetooth: Bluetoothctl, parameterName: string, settingValue: string | null): Promise<void> {
    await bluetooth.send("notify on");
    await bluetooth.awaitOutput(
        "notification setup",
        (line) => line.includes("Notify started") || line.includes("Notifying: yes"),
        10_000,
    );

    const jsonSettingValue = settingValue === null ? "" : parseJsonValue(settingValue);
    console.log(`sending parameter ${parameterName}: ${settingValue}`);
    await bluetooth.writeJson(parameterName, jsonSettingValue, "command");
    await wait(1000);
}

function parseJsonValue(value: string): unknown {
  if (value.length === 0) {
    return value;
  }
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return value;
  }
}

async function communicateWithDevice(deviceAddress: string): Promise<void> {
    const bluetooth = new Bluetoothctl(deviceAddress);
    try {
        await initializeDeviceConnection(bluetooth, deviceAddress);
        console.log("listening on stdin for paramters");
        const input = createInterface({ input: process.stdin, output: process.stdout, crlfDelay: Infinity });
        input.setPrompt("\x1b[34msaberController> \x1b[0m");
        input.prompt();
        try {
            for await (const line of input) {
                const setting = parseSettingLine(line);
                if (setting) {
                    const [parameterName, settingValue] = setting;
                    await sendParameterToDevice(bluetooth, parameterName, settingValue);
                }
                input.prompt();
            }
            console.log("closing ...");
        } finally {
            input.close();
        }
    } finally {
        console.log("Disconnecting device.");
        await bluetooth.close();
    }
}

async function main(args: string[]): Promise<void> {
    const deviceAddress = checkAndParseArgs(args);
    await communicateWithDevice(deviceAddress);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
    void main(process.argv.slice(2)).catch((error: unknown) => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    });
}
