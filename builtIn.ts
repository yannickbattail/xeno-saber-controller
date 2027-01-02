import { connect, disconnect, help, print, quit, scan, wait } from "./builtinFunctions.js";
import { CommandDef } from "./saberController.js";

export type BuiltInDef = CommandDef;

export const BUILT_IN: BuiltInDef[] = [
  { parameter: "help", documentation: "Show help. @help [all]", callback: help },
  { parameter: "@help", documentation: "Show help. @help [all]", callback: help },
  { parameter: "@wait", documentation: "@wait milliseconds,", callback: wait },
  { parameter: "@print", documentation: "Print a message to stderr in magenta.", callback: print },
  { parameter: "@scan", documentation: "Scan for Bluetooth devices and print them.", callback: scan },
  { parameter: "@connect", documentation: "Connect to a Bluetooth device by address.", callback: connect },
  { parameter: "@disconnect", documentation: "Disconnect from the Bluetooth device.", callback: disconnect },
  { parameter: "@quit", documentation: "Quit the application and disconnect from the device.", callback: quit },
  { parameter: "@exit", documentation: "Quit the application and disconnect from the device.", callback: quit },
];
