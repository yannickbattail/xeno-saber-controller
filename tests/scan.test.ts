import { afterEach, describe, expect, it, vi } from "vitest";
import NodeBle from "node-ble";
import { BUILT_IN } from "../builtIn.js";
import { DeviceCommunication } from "../deviceCommunication.js";
import { SaberApi } from "../saberApi.js";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("@scan built-in", () => {
  it("delegates to DeviceCommunication through SaberApi", async () => {
    const scan = BUILT_IN.find(({ parameter }) => parameter === "@scan");
    const device = { scan: vi.fn().mockResolvedValue(undefined) } as unknown as DeviceCommunication;
    const api = new SaberApi(device);

    await scan?.callback(api, "");

    expect(device.scan).toHaveBeenCalledOnce();
  });

  it("initializes Bluetooth for scanning and reuses it for a later connection", async () => {
    vi.useFakeTimers();
    const adapter = {
      isDiscovering: vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true),
      startDiscovery: vi.fn().mockResolvedValue(undefined),
      stopDiscovery: vi.fn().mockResolvedValue(undefined),
      devices: vi.fn().mockResolvedValue([]),
      waitDevice: vi.fn().mockRejectedValue(new Error("device not found")),
    };
    const defaultAdapter = vi.fn().mockResolvedValue(adapter);
    const destroy = vi.fn();
    vi.spyOn(NodeBle, "createBluetooth").mockReturnValue({
      bluetooth: { defaultAdapter },
      destroy,
    } as unknown as ReturnType<typeof NodeBle.createBluetooth>);
    const communication = new DeviceCommunication();

    const scanning = communication.scan();
    await vi.advanceTimersByTimeAsync(5_000);
    await scanning;

    await expect(communication.initConnection("AA:BB:CC:DD:EE:FF")).rejects.toThrow("device not found");
    expect(defaultAdapter).toHaveBeenCalledOnce();
    expect(adapter.waitDevice).toHaveBeenCalledOnce();
    expect(destroy).toHaveBeenCalledOnce();
  });

  it("prints discovered device names and addresses, then stops its discovery session", async () => {
    vi.useFakeTimers();
    const adapter = {
      isDiscovering: vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true),
      startDiscovery: vi.fn().mockResolvedValue(undefined),
      stopDiscovery: vi.fn().mockResolvedValue(undefined),
      devices: vi.fn().mockResolvedValue(["AA:BB:CC:DD:EE:FF"]),
      getDevice: vi.fn().mockResolvedValue({
        getName: vi.fn().mockResolvedValue("Saber"),
        getRSSI: vi.fn().mockResolvedValue("-42"),
        getAdvertisingData: vi.fn().mockResolvedValue({ 3: Uint8Array.from([0xe0, 0xda]) }),
        getServiceData: vi.fn().mockResolvedValue({}),
      }),
    };
    const communication = new DeviceCommunication();
    (communication as unknown as { adapter: typeof adapter }).adapter = adapter;
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);

    const scanning = communication.scan();
    await vi.advanceTimersByTimeAsync(5_000);
    await scanning;

    expect(adapter.startDiscovery).toHaveBeenCalledOnce();
    expect(adapter.devices).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalledWith("✅ AA:BB:CC:DD:EE:FF Saber");
    expect(adapter.stopDiscovery).toHaveBeenCalledOnce();
  });

  it("prints every device with a saber marker, address, and name", async () => {
    vi.useFakeTimers();
    const devices = {
      "AA:BB:CC:DD:EE:01": {
        getName: vi.fn().mockResolvedValue("DAE0 saber"),
        getRSSI: vi.fn().mockResolvedValue("-60"),
        getAdvertisingData: vi.fn().mockResolvedValue({ 3: Uint8Array.from([0xe0, 0xda]) }),
        getServiceData: vi.fn().mockRejectedValue(new Error("No such property 'ServiceData'")),
      },
      "AA:BB:CC:DD:EE:02": {
        getName: vi.fn().mockResolvedValue("3AB0 saber"),
        getRSSI: vi.fn().mockResolvedValue("-55"),
        getAdvertisingData: vi.fn().mockResolvedValue({
          7: Uint8Array.from([
            0xfb, 0x34, 0x9b, 0x5f, 0x80, 0x00, 0x00, 0x80, 0x00, 0x10, 0x00, 0x00, 0xb0, 0x3a, 0x00, 0x00,
          ]),
        }),
        getServiceData: vi.fn().mockResolvedValue({}),
      },
      "AA:BB:CC:DD:EE:03": {
        getName: vi.fn().mockResolvedValue("Saber named, but unrelated"),
        getRSSI: vi.fn().mockResolvedValue("-70"),
        getAdvertisingData: vi.fn().mockResolvedValue({ 3: Uint8Array.from([0x0f, 0x18]) }),
        getServiceData: vi.fn().mockResolvedValue({}),
      },
    };
    const adapter = {
      isDiscovering: vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true),
      startDiscovery: vi.fn().mockResolvedValue(undefined),
      stopDiscovery: vi.fn().mockResolvedValue(undefined),
      devices: vi.fn().mockResolvedValue(Object.keys(devices)),
      getDevice: vi.fn(async (address: string) => devices[address as keyof typeof devices]),
    };
    const communication = new DeviceCommunication();
    (communication as unknown as { adapter: typeof adapter }).adapter = adapter;
    const log = vi.spyOn(console, "log").mockImplementation(() => undefined);

    const scanning = communication.scan();
    await vi.advanceTimersByTimeAsync(5_000);
    await scanning;

    expect(log).toHaveBeenCalledWith("✅ AA:BB:CC:DD:EE:01 DAE0 saber");
    expect(log).toHaveBeenCalledWith("✅ AA:BB:CC:DD:EE:02 3AB0 saber");
    expect(log).toHaveBeenCalledWith("✅ AA:BB:CC:DD:EE:03 Saber named, but unrelated");
  });

  it("does not stop a discovery session it did not start", async () => {
    vi.useFakeTimers();
    const adapter = {
      isDiscovering: vi.fn().mockResolvedValue(true),
      startDiscovery: vi.fn().mockResolvedValue(undefined),
      stopDiscovery: vi.fn().mockResolvedValue(undefined),
      devices: vi.fn().mockResolvedValue([]),
      getDevice: vi.fn(),
    };
    const communication = new DeviceCommunication();
    (communication as unknown as { adapter: typeof adapter }).adapter = adapter;

    const scanning = communication.scan();
    await vi.advanceTimersByTimeAsync(5_000);
    await scanning;

    expect(adapter.startDiscovery).not.toHaveBeenCalled();
    expect(adapter.stopDiscovery).not.toHaveBeenCalled();
  });
});
