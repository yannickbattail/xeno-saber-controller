import { describe, expect, it, vi } from "vitest";
import { DeviceCommunication } from "../deviceCommunication.js";
import { SaberApi } from "../saberApi.js";

describe("SaberApi.BackgroundColor", () => {
  it("sends integer RGB values in the 0-255 range", async () => {
    const sendParameter = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ sendParameter } as unknown as DeviceCommunication);

    await api.BackgroundColor(0, 128, 255);

    expect(sendParameter).toHaveBeenCalledWith("BackgroundColor", "[0,128,255]");
  });

  it("rejects values that are not integers in the 0-255 range", async () => {
    const sendParameter = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ sendParameter } as unknown as DeviceCommunication);

    for (const [red, green, blue] of [[-1, 0, 0], [0, 256, 0], [0, 0, 1.5], [Number.NaN, 0, 0]]) {
      await expect(api.BackgroundColor(red, green, blue)).rejects.toThrow(
        "BackgroundColor values must be integers between 0 and 255.",
      );
    }

    expect(sendParameter).not.toHaveBeenCalled();
  });
});

describe("SaberApi.Volume", () => {
  it("sends integer volume values in the 0-100 range", async () => {
    const sendParameter = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ sendParameter } as unknown as DeviceCommunication);

    await api.Volume(0);
    await api.Volume(100);

    expect(sendParameter).toHaveBeenNthCalledWith(1, "Volume", "0");
    expect(sendParameter).toHaveBeenNthCalledWith(2, "Volume", "100");
  });

  it("rejects values that are not integers in the 0-100 range", async () => {
    const sendParameter = vi.fn().mockResolvedValue(undefined);
    const api = new SaberApi({ sendParameter } as unknown as DeviceCommunication);

    for (const value of [-1, 101, 1.5, Number.NaN]) {
      await expect(api.Volume(value)).rejects.toThrow("Volume must be an integer between 0 and 100.");
    }

    expect(sendParameter).not.toHaveBeenCalled();
  });
});