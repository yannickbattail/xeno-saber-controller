import chalk from "chalk";
import {PARAMETERS} from "./parameters.js";

export type BuiltInDef = {
    parameter: string;
    documentation: string;
    callback: (param: string) => void | Promise<void>
};

export const  BUILT_IN : BuiltInDef[] = [
    { parameter: "help", documentation: "Show help", callback: help},
    { parameter: "@help", documentation: "Show help", callback: help},
    { parameter: "@wait", documentation: "wait X milliseconds", callback: wait},
];

function help(_param: string): void {
    console.log(chalk.bold.cyan("built in commands:"));
    for (const { parameter, documentation } of BUILT_IN) {
        console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
    }

    console.log(chalk.bold.cyan("saber commands:"));
    for (const { parameter, documentation } of PARAMETERS.filter(({ verified }) => verified)) {
        console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
    }

    console.log(chalk.bold.cyan("UNVERIFIED saber commands (use at your own risk):"));
    for (const { parameter, documentation } of PARAMETERS.filter(({ verified }) => !verified)) {
        console.log(`  ${chalk.cyan(parameter)}: ${chalk.gray(documentation)}`);
    }
}

function wait(param: string): Promise<void> {
    const milliseconds = parseInt(param, 10);
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
