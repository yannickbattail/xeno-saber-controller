import chalk from "chalk";
import NodeBle from "node-ble";

const HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
const SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
const AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;

type WriteType = "command" | "request";

export class DeviceCommunication {
    private device: NodeBle.Device | null = null;
    private settingsCharacteristic: NodeBle.GattCharacteristic | null = null;
    private destroyBluetooth: (() => void) | null = null;

    async initConnection(deviceAddress: string): Promise<void> {
        if (this.destroyBluetooth) {
            throw new Error("Device connection is already initialized.");
        }

        const { bluetooth, destroy } = NodeBle.createBluetooth();
        this.destroyBluetooth = destroy;
        try {
            const adapter = await bluetooth.defaultAdapter();
            console.log(chalk.cyan("Scanning for Bluetooth devices..."));

            let startedDiscovery = false;
            if (!await adapter.isDiscovering()) {
                await adapter.startDiscovery();
                startedDiscovery = true;
            }

            let device: NodeBle.Device;
            try {
                device = await adapter.waitDevice(deviceAddress, 30_000);
                console.log(chalk.green(`Device found: ${deviceAddress}`));
            } finally {
                if (startedDiscovery && await adapter.isDiscovering()) {
                    await adapter.stopDiscovery();
                }
            }

            await device.connect();
            this.device = device;
            console.log(chalk.green(`Device connected: ${deviceAddress}`));

            const gattServer = await device.gatt();
            const handshakeCharacteristic = await this.findCharacteristic(gattServer, HANDSHAKE_CHARACTERISTIC);
            this.settingsCharacteristic = await this.findCharacteristic(gattServer, SETTINGS_CHARACTERISTIC);

            await this.writeJson(handshakeCharacteristic, "HandShake", "HelloDamien", "request");
            await this.writeJson(this.settingsCharacteristic, "Authorize", "SaberOfDamien", "command");

            const authorization = (await this.settingsCharacteristic.readValue()).toString("utf8");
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
        const characteristic = this.requireSettingsCharacteristic();
        const jsonSettingValue = this.parseJsonValue(parameterValue);
        console.log(chalk.yellow(`sending parameter ${parameterName}: ${parameterValue}`));
        await this.writeJson(characteristic, parameterName, jsonSettingValue, "command");
        if (this.settingsCharacteristic) {
          const characteristicReturn = (await this.settingsCharacteristic.readValue()).toString("utf8");
          console.log(`return ${characteristicReturn}`)
        }
    }

    async closeConnection(): Promise<void> {
        const device = this.device;
        const destroyBluetooth = this.destroyBluetooth;
        if (!destroyBluetooth) {
            return;
        }
        this.device = null;
        this.settingsCharacteristic = null;
        this.destroyBluetooth = null;
        console.log(chalk.yellow("Disconnecting device."));
        try {
            if (device) {
                await device.disconnect();
            }
        } finally {
            destroyBluetooth();
        }
    }

    private async findCharacteristic(
        gattServer: NodeBle.GattServer,
        characteristicUuid: string,
    ): Promise<NodeBle.GattCharacteristic> {
        for (const serviceUuid of await gattServer.services()) {
            const service = await gattServer.getPrimaryService(serviceUuid);
            const matchedUuid = (await service.characteristics()).find(
                (uuid) => uuid.toLowerCase() === characteristicUuid.toLowerCase(),
            );
            if (matchedUuid) {
                return service.getCharacteristic(matchedUuid);
            }
        }
        throw new Error(`Characteristic ${characteristicUuid} was not found on the device.`);
    }

    private async writeJson(
        characteristic: NodeBle.GattCharacteristic,
        parameterName: string,
        value: unknown,
        type: WriteType,
    ): Promise<void> {
        const message = JSON.stringify([2, {[parameterName]: value}]);
        await characteristic.writeValue(Buffer.from(message, "utf8"), { type });
    }

    private requireSettingsCharacteristic(): NodeBle.GattCharacteristic {
        if (!this.settingsCharacteristic) {
            throw new Error("Device connection has not been initialized.");
        }
        return this.settingsCharacteristic;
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
