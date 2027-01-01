import { help, print, wait } from "./builtinFunctions.js";
import { CommandDef } from "./saberController.js";

export type BuiltInDef = CommandDef;

export const BUILT_IN: BuiltInDef[] = [
  { parameter: "help", documentation: "Show help. @help [all]", callback: help },
  { parameter: "@help", documentation: "Show help. @help [all]", callback: help },
  { parameter: "@wait", documentation: "@wait milliseconds,", callback: wait },
  { parameter: "@print", documentation: "Print a message to stderr in magenta.", callback: print },
];
