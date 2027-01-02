import { describe, expect, it, vi } from "vitest";
import { type ParameterDef, PARAMETERS, type ParameterType } from "../parameters.js";
import { SaberApi } from "../saberApi.js";

function parameterFor(name: string): ParameterDef {
  const parameter = PARAMETERS.find(({ parameter }) => parameter === name);
  if (!parameter) {
    throw new Error(`Unknown parameter: ${name}`);
  }
  return parameter;
}

function createApiMock() {
  const methods = new Map<string, ReturnType<typeof vi.fn>>();
  const api = new Proxy(
    {},
    {
      get: (_target, property: string | symbol) => {
        const name = String(property);
        let method = methods.get(name);
        if (!method) {
          method = vi.fn(async () => undefined);
          methods.set(name, method);
        }
        return method;
      },
    },
  ) as SaberApi;
  return { api, methods };
}

describe("parameter callbacks", () => {
  it("assigns a callback to every parameter", () => {
    expect(PARAMETERS.every(({ callback }) => typeof callback === "function")).toBe(true);
  });

  it("dispatches every parameter to the matching SaberApi method", async () => {
    const apiMethodNames: Record<string, string> = {
      DragStart: "Drag",
      DragStop: "Drag",
      LightOff: "PowerOn",
      LightOn: "PowerOn",
      LockupStart: "Lockup",
      LockupStop: "Lockup",
    };
    const fixedArguments: Record<string, unknown[]> = {
      BackgroundColor: [200, 0, 255],
      Color: [200, 0, 255],
      DragStart: [true],
      DragStop: [false],
      LightOff: [false],
      LightOn: [true],
      LockupStart: [true],
      LockupStop: [false],
    };
    const values: Record<ParameterType, { input: string; expected: unknown }> = {
      String: { input: "a saber", expected: "a saber" },
      boolean: { input: "yes", expected: true },
      int: { input: "42", expected: 42 },
      JSONArray: { input: "[1, 2]", expected: [1, 2] },
      none: { input: "", expected: "" },
    };

    for (const parameter of PARAMETERS) {
      const { api, methods } = createApiMock();
      const { input, expected } =
        parameter.parameter === "BackgroundColor"
          ? { input: "[200,0,255]", expected: [200, 0, 255] }
          : parameter.parameter === "Color"
            ? { input: "200 0 255", expected: [200, 0, 255] }
          : values[parameter.type];
      await parameter.callback(api, input);
      const apiMethodName = apiMethodNames[parameter.parameter] ?? parameter.parameter;
      const method = [...methods.entries()].find(([name]) => name.toLowerCase() === apiMethodName.toLowerCase())?.[1];
      expect(method, `No API method called for ${parameter.parameter}`).toBeDefined();
      expect(method).toHaveBeenCalledTimes(1);
      const expectedArguments = fixedArguments[parameter.parameter] ?? (parameter.type === "none" ? [] : [expected]);
      expect(method).toHaveBeenCalledWith(...expectedArguments);
    }
  });

  it("parses BackgroundColor RGB values before dispatch", async () => {
    const { api, methods } = createApiMock();
    await parameterFor("BackgroundColor").callback(api, "[200,0,255]");
    expect(methods.get("BackgroundColor")).toHaveBeenCalledWith(200, 0, 255);
  });

  it("converts boolean values to booleans", async () => {
    const { api, methods } = createApiMock();
    await parameterFor("BattleMode").callback(api, "FALSE");
    expect(methods.get("BattleMode")).toHaveBeenCalledWith(false);
  });

  it("parses integers and JSON arrays before dispatch", async () => {
    const { api, methods } = createApiMock();
    await parameterFor("AwakenTime").callback(api, " +42 ");
    await parameterFor("FileID").callback(api, "[1, 2]");
    expect(methods.get("AwakenTime")).toHaveBeenCalledWith(42);
    expect(methods.get("FileID")).toHaveBeenCalledWith([1, 2]);
  });

  it("rejects malformed JSON array values", async () => {
    const { api } = createApiMock();
    await expect(parameterFor("FileID").callback(api, "not json")).rejects.toThrow(SyntaxError);
  });
});
