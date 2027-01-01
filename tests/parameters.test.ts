import { describe, expect, it, vi } from "vitest";
import { PARAMETERS, type ParameterDef, type ParameterType } from "../parameters.js";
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
    const { api, methods } = createApiMock();
    const values: Record<ParameterType, { input: string; expected: unknown }> = {
      String: { input: "a saber", expected: "a saber" },
      boolean: { input: "yes", expected: true },
      int: { input: "42", expected: 42 },
      JSONArray: { input: "[1, 2]", expected: [1, 2] },
    };

    for (const parameter of PARAMETERS) {
      const { input, expected } = values[parameter.type];
      await parameter.callback(api, input);
      const method = [...methods.entries()].find(
        ([name]) => name.toLowerCase() === parameter.parameter.toLowerCase(),
      )?.[1];
      expect(method, `No API method called for ${parameter.parameter}`).toBeDefined();
      expect(method).toHaveBeenCalledTimes(1);
      expect(method).toHaveBeenCalledWith(expected);
    }
  });

  it("preserves empty string values", async () => {
    const { api, methods } = createApiMock();
    await parameterFor("BackgroundColor").callback(api, "");
    expect(methods.get("BackgroundColor")).toHaveBeenCalledWith("");
  });

  it("converts boolean values to booleans", async () => {
    const { api, methods } = createApiMock();
    await parameterFor("Blaster").callback(api, "1");
    await parameterFor("BattleMode").callback(api, "FALSE");
    expect(methods.get("Blaster")).toHaveBeenCalledWith(true);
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
