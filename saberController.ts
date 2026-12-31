import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {PARAMETERS} from "./parameters.js";
import {Bluetoothctl} from "./bluetoothctl.js";

const DEFAULT_DEVICE_ADDRESS = "B0:A7:32:27:07:1A";
const DEFAULT_PARAMETER = "HardwareVersion";
const HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
const SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
const BLUETOOTH_ADDRESS = /[0-9a-f]{2}(?::[0-9a-f]{2}){5}/i;
const AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;

function checkAndParseArgs(args: string[]): [deviceAddress: string, parameterName: string, settingValue: string | null] {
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
    return [deviceAddress, parameterName, settingValue];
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

async function communicateWithDevice(deviceAddress: string, parameterName: string, settingValue: string | null): Promise<void> {
    const bluetooth = new Bluetoothctl(deviceAddress);
    try {
        await initializeDeviceConnection(bluetooth, deviceAddress);
        await sendParameterToDevice(bluetooth, parameterName, settingValue);
    } finally {
        await bluetooth.close();
    }
}

async function main(args: string[]): Promise<void> {
    const [deviceAddress, parameterName, settingValue] = checkAndParseArgs(args);
    await communicateWithDevice(deviceAddress, parameterName, settingValue);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
    void main(process.argv.slice(2)).catch((error: unknown) => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    });
}
