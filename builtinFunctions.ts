import chalk from "chalk";
import { PARAMETERS } from "./parameters.js";
import { BUILT_IN } from "./builtIn.js";
import { SaberApi } from "./saberApi.js";

export async function help(_: SaberApi, param: string): Promise<void> {
  console.log(chalk.bold.cyan("built in commands:"));
  for (const { parameter, documentation } of BUILT_IN) {
    console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
  }

  console.log(chalk.bold.cyan("saber commands:"));
  for (const { parameter, documentation } of PARAMETERS.filter(({ verified }) => verified)) {
    console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
  }

  if (param === "all") {
    console.log(chalk.bold.cyan("UNVERIFIED saber commands (use at your own risk):"));
    for (const { parameter, documentation } of PARAMETERS.filter(({ verified }) => !verified)) {
      console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
    }
  }
}

export async function wait(_: SaberApi, param: string): Promise<void> {
  const milliseconds = parseInt(param, 10);
  if (Number.isNaN(milliseconds)) {
    console.error(chalk.red("argument must an integer."));
  }
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function print(_: SaberApi, message: string): Promise<void> {
  console.error(chalk.magenta(message));
}

export async function scan(api: SaberApi): Promise<void> {
  await api.scan();
}

export async function connect(api: SaberApi, param: string): Promise<void> {
  const address = param.trim().toUpperCase();
  if (!/^[0-9a-f]{2}(?::[0-9a-f]{2}){5}$/i.test(address)) {
    throw new Error("Usage: connect <BLUETOOTH_ADDRESS> (AA:BB:CC:DD:EE:FF)");
  }
  await api.connect(address);
}

export async function disconnect(api: SaberApi): Promise<void> {
  await api.disconnect();
}

export async function quit(api: SaberApi): Promise<void> {
  await api.disconnect();
}
