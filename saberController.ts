import {createInterface} from "node:readline";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";
import chalk from "chalk";
import {PARAMETERS} from "./parameters.js";
import {BUILT_IN} from "./builtIn.js";
import {DeviceCommunication} from "./deviceCommunication.js";

const BLUETOOTH_ADDRESS = /[0-9a-f]{2}(?::[0-9a-f]{2}){5}/i;

function checkAndParseArgs(args: string[]): string {
    if (args.length !== 1) {
        throw new Error("Usage: node saberController.js <BLUETOOTH_ADDRESS>; provide <parameter> <value> on each stdin line");
    }
    const deviceAddress = args[0].toUpperCase();
    if (!BLUETOOTH_ADDRESS.test(deviceAddress)) {
        throw new Error("Bluetooth address must use the form AA:BB:CC:DD:EE:FF");
    }
    return deviceAddress;
}

function parseSettingLine(line: string): [parameterName: string, settingValue: string] | null {
    if (line.trim().length === 0) {
        return null;
    }
    const match = /^(\S+)(?:\s+(.*))?$/.exec(line);
    if (!match) {
        console.warn(chalk.yellow("Expected each stdin line in the form <parameter> <value>"));
        return null;
    }
    const requestedParameterName = match[1];
    const matchesRequestedName = ({ parameter }: { parameter: string }) =>
        parameter.toLowerCase() === requestedParameterName.toLowerCase();
    const matchedParameter = PARAMETERS.find(matchesRequestedName) ?? BUILT_IN.find(matchesRequestedName);
    if (!matchedParameter) {
      console.warn(chalk.yellow(`Unsupported parameter: ${requestedParameterName}. See Parameters.md for the supported parameters.`));
      return null;
    }
    return [matchedParameter.parameter, match[2] ?? ""];
}

async function communicateWithDevice(deviceAddress: string): Promise<void> {
    const device = new DeviceCommunication();
    try {
        await device.initConnection(deviceAddress);
        console.log(chalk.cyan("listening on stdin for paramters"));
        const input = createInterface({ input: process.stdin, output: process.stdout, crlfDelay: Infinity });
        input.setPrompt(chalk.blue("saberController> "));
        input.prompt();
        try {
            for await (const line of input) {
                const parameter = parseSettingLine(line);
                if (parameter) {
                    const [parameterName, parameterValue] = parameter;
                    const builtIn = BUILT_IN.find(({ parameter }) => parameter === parameterName);
                    if (builtIn) {
                        await builtIn.callback(parameterValue);
                    } else {
                        await device.sendParameter(parameterName, parameterValue);
                    }
                }
                input.prompt();
            }
            console.log(chalk.yellow("closing ..."));
        } finally {
            input.close();
        }
    } finally {
        await device.closeConnection();
    }
}

async function main(args: string[]): Promise<void> {
    const deviceAddress = checkAndParseArgs(args);
    await communicateWithDevice(deviceAddress);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
    void main(process.argv.slice(2)).catch((error: unknown) => {
        console.error(chalk.red(error instanceof Error ? error.message : String(error)));
        process.exitCode = 1;
    });
}
