import chalk from "chalk";
import { PARAMETERS } from "./parameters.js";
import { BUILT_IN } from "./builtIn.js";
import { SaberApi } from "./saberApi.js";

export function help(_: SaberApi, param: string): void {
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

export function wait(_: SaberApi, param: string): Promise<void> {
  const milliseconds = parseInt(param, 10);
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export function print(_: SaberApi, message: string): void {
  console.error(chalk.magenta(message));
}
