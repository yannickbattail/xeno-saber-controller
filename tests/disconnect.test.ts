import { describe, expect, it, vi } from "vitest";
import { BUILT_IN } from "../builtIn.js";
import { DeviceCommunication } from "../deviceCommunication.js";
import { SaberApi } from "../saberApi.js";

describe("disconnect built-in", () => {
  it("delegates both command names to DeviceCommunication.closeConnection", async () => {
    const closeConnection = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ closeConnection } as unknown as DeviceCommunication);

    for (const name of ["disconnect", "@disconnect"]) {
      const command = BUILT_IN.find(({ parameter }) => parameter === name);
      await command?.callback(api, "");
    }

    expect(closeConnection).toHaveBeenCalledTimes(2);
  });
});