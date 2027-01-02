import { describe, expect, it, vi } from "vitest";
import { BUILT_IN } from "../builtIn.js";
import { DeviceCommunication } from "../deviceCommunication.js";
import { SaberApi } from "../saberApi.js";

describe("connect built-in", () => {
  it("delegates the Bluetooth address to DeviceCommunication.initConnection", async () => {
    const initConnection = vi.fn().mockResolvedValue(undefined);
    const device = { initConnection } as unknown as DeviceCommunication;
    const api = new SaberApi(device);
    const command = BUILT_IN.find(({ parameter }) => parameter === "@connect");

    await command?.callback(api, "b0:a7:32:27:07:1a");

    expect(initConnection).toHaveBeenCalledOnce();
    expect(initConnection).toHaveBeenCalledWith("B0:A7:32:27:07:1A");
  });

  it("rejects an invalid Bluetooth address", async () => {
    const initConnection = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ initConnection } as unknown as DeviceCommunication);
    const command = BUILT_IN.find(({ parameter }) => parameter === "@connect");

    await expect(command?.callback(api, "not-an-address")).rejects.toThrow("Usage: connect");
    await expect(command?.callback(api, "device B0:A7:32:27:07:1A")).rejects.toThrow("Usage: connect");
    expect(initConnection).not.toHaveBeenCalled();
  });
});
