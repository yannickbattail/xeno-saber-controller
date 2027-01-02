import { describe, expect, it, vi } from "vitest";
import { BUILT_IN } from "../builtIn.js";
import { DeviceCommunication } from "../deviceCommunication.js";
import { SaberApi } from "../saberApi.js";

describe("disconnect built-in", () => {
  it("delegates the disconnect command to DeviceCommunication.closeConnection", async () => {
    const closeConnection = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ closeConnection } as unknown as DeviceCommunication);
    const command = BUILT_IN.find(({ parameter }) => parameter === "@disconnect");

    await command?.callback(api, "");

    expect(closeConnection).toHaveBeenCalledOnce();
  });
});
