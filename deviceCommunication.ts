import chalk from "chalk";
import NodeBle from "node-ble";

type WriteType = "command" | "request";

export class DeviceCommunication {
  private static readonly HANDSHAKE_CHARACTERISTIC = "0000dae1-0000-1000-8000-00805f9b34fb";
  private static readonly SETTINGS_CHARACTERISTIC = "00003ab1-0000-1000-8000-00805f9b34fb";
  private static readonly AUTHORIZED = /"Authorize"\s*:\s*"AccessAllowed"/;
  private static readonly SCAN_DURATION_MS = 5_000;
  private static readonly SABER_SERVICE_UUIDS = new Set([
    "0000dae000001000800000805f9b34fb",
    "00003ab000001000800000805f9b34fb",
  ]);
  private static readonly SABER_SHORT_SERVICE_UUIDS = new Set(["dae0", "3ab0"]);
  private static readonly SERVICE_UUID_AD_TYPES = new Map([
    [0x02, 2],
    [0x03, 2],
    [0x04, 4],
    [0x05, 4],
    [0x06, 16],
    [0x07, 16],
  ]);

  private device: NodeBle.Device | null = null;
  private adapter: NodeBle.Adapter | null = null;
  private settingsCharacteristic: NodeBle.GattCharacteristic | null = null;
  private destroyBluetooth: (() => void) | null = null;

  private static isSaberServiceUuid(serviceUuid: string): boolean {
    const normalizedUuid = serviceUuid.toLowerCase().replace(/^0x/, "").replace(/-/g, "");
    return (
      DeviceCommunication.SABER_SERVICE_UUIDS.has(normalizedUuid) ||
      DeviceCommunication.SABER_SHORT_SERVICE_UUIDS.has(normalizedUuid) ||
      (normalizedUuid.length === 8 &&
        normalizedUuid.startsWith("0000") &&
        DeviceCommunication.SABER_SHORT_SERVICE_UUIDS.has(normalizedUuid.slice(4)))
    );
  }

  private static toBytes(value: unknown): number[] {
    if (value instanceof Uint8Array) {
      return Array.from(value);
    }
    if (Array.isArray(value) && value.every((byte) => Number.isInteger(byte) && byte >= 0 && byte <= 0xff)) {
      return value;
    }
    return [];
  }

  private static containsSaberServiceUuid(advertisingData: Record<string, unknown>): boolean {
    for (const [advertisingType, value] of Object.entries(advertisingData)) {
      const uuidSize = DeviceCommunication.SERVICE_UUID_AD_TYPES.get(Number(advertisingType));
      if (!uuidSize) {
        continue;
      }

      const bytes = DeviceCommunication.toBytes(value);
      for (let offset = 0; offset + uuidSize <= bytes.length; offset += uuidSize) {
        const serviceUuid = bytes
          .slice(offset, offset + uuidSize)
          .reverse()
          .map((byte) => byte.toString(16).padStart(2, "0"))
          .join("");
        if (DeviceCommunication.isSaberServiceUuid(serviceUuid)) {
          return true;
        }
      }
    }
    return false;
  }

  private static async advertisesSaberService(device: NodeBle.Device): Promise<boolean> {
    let serviceData: Record<string, unknown> = {};
    try {
      serviceData = await device.getServiceData();
    } catch {
      // BlueZ may omit ServiceData when the device does not advertise any.
    }
    if (Object.keys(serviceData).some(DeviceCommunication.isSaberServiceUuid)) {
      return true;
    }

    try {
      return DeviceCommunication.containsSaberServiceUuid(await device.getAdvertisingData());
    } catch {
      return false;
    }
  }

  async initConnection(deviceAddress: string): Promise<void> {
    if (this.device) {
      throw new Error("Device connection is already initialized.");
    }

    const adapter = await this.initializeAdapter();
    try {
      console.log(chalk.cyan("Scanning for Bluetooth devices..."));

      let startedDiscovery = false;
      if (!(await adapter.isDiscovering())) {
        await adapter.startDiscovery();
        startedDiscovery = true;
      }

      let device: NodeBle.Device;
      try {
        device = await adapter.waitDevice(deviceAddress, 30_000);
        console.log(chalk.green(`Device found: ${deviceAddress}`));
      } finally {
        if (startedDiscovery && (await adapter.isDiscovering())) {
          await adapter.stopDiscovery();
        }
      }

      await device.connect();
      this.device = device;
      console.log(chalk.green(`Device connected: ${deviceAddress}`));

      const gattServer = await device.gatt();
      const handshakeCharacteristic = await this.findCharacteristic(
        gattServer,
        DeviceCommunication.HANDSHAKE_CHARACTERISTIC,
      );
      this.settingsCharacteristic = await this.findCharacteristic(
        gattServer,
        DeviceCommunication.SETTINGS_CHARACTERISTIC,
      );

      await this.writeJson(handshakeCharacteristic, "HandShake", "HelloDamien", "request");
      await this.writeJson(this.settingsCharacteristic, "Authorize", "SaberOfDamien", "command");

      const authorization = (await this.settingsCharacteristic.readValue()).toString("utf8");
      if (!DeviceCommunication.AUTHORIZED.test(authorization)) {
        throw new Error(`The device did not report Authorize=AccessAllowed: ${authorization}`);
      }
      console.log(chalk.green("Device authorized."));
    } catch (error) {
      await this.closeConnection();
      throw error;
    }
  }

  async scan(): Promise<void> {
    const adapter = await this.initializeAdapter();

    console.log(chalk.cyan("Scanning for Bluetooth devices..."));
    let startedDiscovery = false;
    if (!(await adapter.isDiscovering())) {
      await adapter.startDiscovery();
      startedDiscovery = true;
    }

    try {
      await new Promise((resolve) => setTimeout(resolve, DeviceCommunication.SCAN_DURATION_MS));
      const addresses = await adapter.devices();
      if (addresses.length === 0) {
        console.log(chalk.yellow("No Bluetooth devices found."));
        return;
      }

      let foundSaber = false;
      for (const address of addresses) {
        const device = await adapter.getDevice(address);
        const name = (await device.getName().catch(() => "")) || "Unknown device";
        const isSaber =
          name.toLowerCase().includes("saber") || (await DeviceCommunication.advertisesSaberService(device));
        console.log(`${isSaber ? "✅" : "? "} ${address} ${name}`);
        if (isSaber) {
          foundSaber = true;
        }
      }
      if (!foundSaber) {
        console.log(chalk.yellow("No light sabers found."));
      }
    } finally {
      if (startedDiscovery && (await adapter.isDiscovering())) {
        await adapter.stopDiscovery();
      }
    }
  }

  private async initializeAdapter(): Promise<NodeBle.Adapter> {
    if (this.adapter) {
      return this.adapter;
    }

    const { bluetooth, destroy } = NodeBle.createBluetooth();
    this.destroyBluetooth = destroy;
    try {
      this.adapter = await bluetooth.defaultAdapter();
      return this.adapter;
    } catch (error) {
      this.destroyBluetooth = null;
      destroy();
      throw error;
    }
  }

  async sendParameter(parameterName: string, parameterValue: string): Promise<void> {
    try {
      const characteristic = this.requireSettingsCharacteristic();
      const jsonSettingValue = this.parseJsonValue(parameterValue);
      console.log(chalk.yellow(`sending parameter ${parameterName}: ${parameterValue}`));
      await this.writeJson(characteristic, parameterName, jsonSettingValue, "command");
      if (this.settingsCharacteristic) {
        const characteristicReturn = (await this.settingsCharacteristic.readValue()).toString("utf8");
        console.log(`return ${characteristicReturn}`);
      }
    } catch (e) {
      console.log(chalk.red(e instanceof Error ? e.message : String(e)));
    }
  }

  async closeConnection(): Promise<void> {
    const device = this.device;
    const destroyBluetooth = this.destroyBluetooth;
    if (!destroyBluetooth) {
      return;
    }
    this.device = null;
    this.adapter = null;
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
    const message = JSON.stringify([2, { [parameterName]: value }]);
    await characteristic.writeValue(Buffer.from(message, "utf8"), { type });
  }

  private requireSettingsCharacteristic(): NodeBle.GattCharacteristic {
    if (!this.settingsCharacteristic) {
      throw new Error(
        "No saber is connected. Use the command `@scan` to find your saber and then `@connect AA:BB:CC:DD:EE:FF`",
      );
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
