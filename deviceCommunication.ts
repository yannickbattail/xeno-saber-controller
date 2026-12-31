import chalk from "chalk";
import {Bluetoothctl} from "./bluetoothctl.js";

const HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
const SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
const AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;

export class DeviceCommunication {
    private bluetooth: Bluetoothctl | null = null;

    async initConnection(deviceAddress: string): Promise<void> {
        if (this.bluetooth) {
            throw new Error("Device connection is already initialized.");
        }

        const bluetooth = new Bluetoothctl(deviceAddress);
        this.bluetooth = bluetooth;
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
            console.log(chalk.green("Device authorized."));
        } catch (error) {
            await this.closeConnection();
            throw error;
        }
    }

    async sendParameter(parameterName: string, parameterValue: string): Promise<void> {
        const bluetooth = this.requireBluetooth();
        await bluetooth.send("notify on");
        await bluetooth.awaitOutput(
            "notification setup",
            (line) => line.includes("Notify started") || line.includes("Notifying: yes"),
            10_000,
        );

        const jsonSettingValue = this.parseJsonValue(parameterValue);
        console.log(chalk.yellow(`sending parameter ${parameterName}: ${parameterValue}`));
        await bluetooth.writeJson(parameterName, jsonSettingValue, "command");
        await new Promise((resolve) => setTimeout(resolve, 1_000));
    }

    async closeConnection(): Promise<void> {
        const bluetooth = this.bluetooth;
        if (!bluetooth) {
            return;
        }
        this.bluetooth = null;
        console.log(chalk.yellow("Disconnecting device."));
        await bluetooth.close();
    }

    private requireBluetooth(): Bluetoothctl {
        if (!this.bluetooth) {
            throw new Error("Device connection has not been initialized.");
        }
        return this.bluetooth;
    }

    private parseJsonValue(value: string): unknown {
        if (value.length === 0) {
            return value;
        }
        try {
            return JSON.parse(value) as unknown;
        } catch {
            return value;
        }
    }
}
