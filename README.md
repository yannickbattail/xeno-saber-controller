# xeno saber controller

A command-line tool for changing settings on a compatible Bluetooth Low Energy (BLE) saber. It connects through BlueZ
using [`node-ble`](https://www.npmjs.com/package/node-ble), performs the saber's HandShake and authorization exchange,
then accepts setting changes interactively on standard input.

## Disclaimer

Use this application at your own risk. Incorrect settings or commands may damage or brick your saber, and in the worst
case could cause a fire involving the battery or LEDs.

Only few commands have been tested see [Parameters.md](Parameters.md) ; all other parameters are untested.

## Requirements

- Linux with BlueZ and a working Bluetooth adapter.
- Node.js and npm.
- Permission to access the system D-Bus Bluetooth service.
- The saber powered on and within Bluetooth range.

## Install and build

From the project directory, install the dependencies and compile the TypeScript source:

```sh
npm ci
npm run build
```

## Run

Pass the saber's Bluetooth address as the only argument:

```sh
npm start -- AA:BB:CC:DD:EE:FF
```

After the device is connected and authorized, the application displays the blue `saberController> ` prompt. Enter one
setting per line in the form `<parameter> <value>`:

```text
PowerOn true
Volume 80
BackgroundColor [0,0,255]
```

Each setting is sent as it is entered. Parameter names are matched without regard to case; the canonical name from the
supported parameter list is used when sending the setting. The value is interpreted as JSON when valid JSON is provided
(for example, `true`, `80`, `[0,0,255]`, or a quoted string); otherwise, it is sent as a string. Blank lines are
ignored. Press `Ctrl-D` to close standard input and disconnect from the saber.

You can also pipe settings into the application instead of typing them interactively. For example, to set the background
color to red:

```sh
echo 'PowerOn 1
BackgroundColor [255,0,0]' | npm start -- AA:BB:CC:DD:EE:FF
```

For a more entertaining demo, run the included `tester` script:

```sh
npm run tester -- AA:BB:CC:DD:EE:FF
```

The script sends a timed sequence of power and color changes, with a few humorous Star Wars-themed messages along the
way, and powers the saber off at the end.

See [`Parameters.md`](Parameters.md) for all supported parameter names and their documented types.

## Connection process

The application scans for the specified device for up to 30 seconds, connects, sends the HandShake and Authorize
messages, and checks that the saber reports authorization as `AccessAllowed`. Once authorized, it listens for setting
lines until standard input closes, then disconnects.

## Development

- `npm run build` compiles the TypeScript files into `dist/`.
- `npm start -- <BLUETOOTH_ADDRESS>` runs the compiled application.

## Project files

- `saberController.ts` handles command-line arguments and interactive standard input.
- `deviceCommunication.ts` implements BLE discovery, connection, authorization, setting writes, and disconnection.
- `parameters.ts` contains the supported parameters used to validate input; `Parameters.md` documents their types.
