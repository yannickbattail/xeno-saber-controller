import { createInterface } from "node:readline";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import chalk from "chalk";
import { PARAMETERS } from "./parameters.js";
import { BUILT_IN } from "./builtIn.js";
import { DeviceCommunication } from "./deviceCommunication.js";
import { SaberApi } from "./saberApi.js";

const BLUETOOTH_ADDRESS = /[0-9a-f]{2}(?::[0-9a-f]{2}){5}/i;

export type CommandDef = {
  parameter: string;
  documentation: string;
  callback: (api: SaberApi, param: string) => Promise<void>;
};

function checkAndParseArgs(args: string[]): string | undefined {
  if (args.length > 1) {
    throw new Error(
      "Usage: node saberController.js [BLUETOOTH_ADDRESS]; provide <command> <value> on each stdin line",
    );
  }
  if (args.length === 0) {
    return undefined;
  }
  const deviceAddress = args[0].toUpperCase();
  if (!BLUETOOTH_ADDRESS.test(deviceAddress)) {
    throw new Error("Bluetooth address must use the form AA:BB:CC:DD:EE:FF");
  }
  return deviceAddress;
}

function parseSettingLine(line: string): { command: CommandDef; arg: string } | null {
  if (line.trim().length === 0) {
    return null;
  }
  const match = /^(\S+)(?:\s+(.*))?$/.exec(line);
  if (!match) {
    console.warn(chalk.yellow("Expected each stdin line in the form <parameter> <value>"));
    return null;
  }
  const requestedParameterName = match[1];
  const commands: CommandDef[] = [...PARAMETERS, ...BUILT_IN];
  const matchedParameter = commands.find(
    ({ parameter }: { parameter: string }) => parameter.toLowerCase() === requestedParameterName.toLowerCase(),
  );
  if (!matchedParameter) {
    console.warn(chalk.yellow(`Unknown command: ${requestedParameterName}. Type @help for the list of commands`));
    return null;
  }
  return { command: matchedParameter, arg: match[2] ?? "" };
}

async function communicateWithDevice(deviceAddress?: string): Promise<void> {
  const device = new DeviceCommunication();
  try {
    if (deviceAddress) {
      await device.initConnection(deviceAddress);
    }
    const api = new SaberApi(device);
    console.log(chalk.cyan(`Waiting for commands. type ${chalk.bold("@help")} for the list of commands`));
    const input = createInterface({ input: process.stdin, output: process.stdout, crlfDelay: Infinity });
    input.setPrompt(chalk.blue("saberController> "));
    input.prompt();
    try {
      for await (const line of input) {
        const command = parseSettingLine(line);
        if (command) {
          await command.command.callback(api, command.arg);
          if (command.command.parameter === "@quit") {
            break;
          }
        } else {
          console.warn(chalk.yellow(`Unknown command. Type @help for the list of commands`));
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
