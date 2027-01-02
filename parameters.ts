import { CommandDef } from "./saberController.js";

export type ParameterType = "String" | "boolean" | "int" | "JSONArray" | "none";

export type ParameterDef = CommandDef & {
  type: ParameterType;
  verified: boolean;
};

function parseBoolean(param: string) {
  const p = param.toLowerCase();
  return p === "1" || p === "true" || p === "yes" || p === "y" || p === "on";
}

export const PARAMETERS: ParameterDef[] = [
  {
    parameter: "Authorize",
    type: "String",
    verified: true,
    callback: async (api, param) => {
      await api.Authorize(param);
    },
    documentation: "You dont need to use it. It is used in the Authorization step an also `HandShake`.",
  },
  {
    parameter: "AwakenTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.AwakenTime(parseInt(param));
    },
    documentation:
      "Time value related to waking/awakening behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "BackgroundColor",
    type: "String",
    verified: true,
    callback: async (api, param) => {
      const [red, green, blue] = param.split(" ", 3);
      await api.BackgroundColor(parseInt(red), parseInt(green), parseInt(blue));
    },
    documentation:
      "change the color of the blade. take an array of 3 integer range 0-255: red, green, blue. ex: [200,0,255]",
  },
  {
    parameter: "Color",
    type: "String",
    verified: true,
    callback: async (api, param) => {
      const [red, green, blue] = param.split(" ", 3);
      await api.Color(parseInt(red), parseInt(green), parseInt(blue));
    },
    documentation:
      "change the color of the blade. take an array of 3 integer range 0-255: red, green, blue. ex: [200,0,255]",
  },
  {
    parameter: "BattleMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.BattleMode(parseBoolean(param));
    },
    documentation: "Enable a battle/combat mode; exact behavior depends on the saber firmware (inferred).",
  },
  {
    parameter: "BGMOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.BGMOn(parseBoolean(param));
    },
    documentation:
      "Enable/disable background music playback (inferred; the sound enum includes a `track`/background-music event).",
  },
  {
    parameter: "Blaster",
    type: "none",
    verified: true,
    documentation: "play sound/effect. value 1 (0 do nothing)",
    callback: async (api) => {
      await api.Blaster();
    },
  },
  {
    parameter: "BlasterMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.BlasterMode(parseBoolean(param));
    },
    documentation:
      "Enable a blaster-style blade/operating mode; the manufacturer lists this among supported blade modes.",
  },
  {
    parameter: "BlockMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.BlockMode(parseBoolean(param));
    },
    documentation: "Enable a blocking/deflection effect mode (inferred).",
  },
  {
    parameter: "Brightness",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.Brightness(parseInt(param));
    },
    documentation: "Blade brightness level; the manufacturer lists brightness adjustment as an app function.",
  },
  {
    parameter: "ButtonNum",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.ButtonNum(parseInt(param));
    },
    documentation:
      "Number of saber buttons; the settings screen maps `1` and `2` to single- and dual-button layouts (app-observed).",
  },
  {
    parameter: "Clash",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Clash();
    },
    documentation: "play clash/impact sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "ClashOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.ClashOn(parseBoolean(param));
    },
    documentation: "Likely enable flash-on-clash behavior, distinct from the `Clash` sound/effect toggle (inferred).",
  },
  {
    parameter: "ClashSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.ClashSensitivity(parseInt(param));
    },
    documentation:
      "Sensitivity/threshold for detecting blade impacts or clashes; the exact scale is undocumented (inferred).",
  },
  {
    parameter: "Countdown",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.Countdown(parseBoolean(param));
    },
    documentation:
      "Enable/disable a countdown feature; what it counts down to is not established by the source (inferred).",
  },
  {
    parameter: "CurrentBlaster",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentBlaster(parseInt(param));
    },
    documentation: "Selected blaster sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentClash",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentClash(parseInt(param));
    },
    documentation: "Selected clash/impact sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentDrag",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentDrag(parseInt(param));
    },
    documentation: "Selected drag sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentForce",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentForce(parseInt(param));
    },
    documentation: "Selected Force sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentLightEffect",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentLightEffect(parseInt(param));
    },
    documentation: "Selected light/blade effect preset index (inferred).",
  },
  {
    parameter: "CurrentLockup",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentLockup(parseInt(param));
    },
    documentation: "Selected lockup sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentMode",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentMode(parseInt(param));
    },
    documentation:
      "Currently selected operating mode index; the exact mode list is not documented in this field (inferred).",
  },
  {
    parameter: "CurrentPostOff",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentPostOff(parseInt(param));
    },
    documentation:
      "Selected post-shutdown tail sound/effect variant index (inferred from the `postoff` event name in the sound enum).",
  },
  {
    parameter: "CurrentSoundPackageNo",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.CurrentSoundPackageNo(parseInt(param));
    },
    documentation:
      "Index of the selected sound package/font; the model uses it as a fallback display number for the font name (app-observed).",
  },
  {
    parameter: "Drag",
    type: "boolean",
    verified: true,
    callback: async (api, param) => {
      await api.Drag(parseBoolean(param));
    },
    documentation: "play the drag sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "DragStart",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Drag(true);
    },
    documentation: "Start the drag sound/effect.",
  },
  {
    parameter: "DragStop",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Drag(false);
    },
    documentation: "Stop the drag sound/effect.",
  },
  {
    parameter: "FastColorChanging",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.FastColorChanging(parseBoolean(param));
    },
    documentation:
      "Enable fast color-changing behavior (manufacturer describes fast color changing as a supported feature).",
  },
  {
    parameter: "FileID",
    type: "JSONArray",
    verified: false,
    callback: async (api, param) => {
      await api.FileID(JSON.parse(param) as unknown[]);
    },
    documentation:
      "Identifier for the active custom function/profile file. The function screen updates it after a function upload (app-observed).",
  },
  {
    parameter: "fontname",
    type: "String",
    verified: false,
    callback: async (api, param) => {
      await api.Fontname(param);
    },
    documentation:
      "Display name of the current sound font/package; if empty, the model falls back to the current package number plus one (app-observed).",
  },
  {
    parameter: "Force",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Force();
    },
    documentation: "play the Force sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "GhostMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.GhostMode(parseBoolean(param));
    },
    documentation: "Enable the board's Ghost blade/operating mode; visual behavior is firmware-specific.",
  },
  {
    parameter: "HardwareType",
    type: "String",
    verified: false,
    callback: async (api, param) => {
      await api.HardwareType(param);
    },
    documentation:
      "Hardware/blade type. The settings screen displays `Pixel` or `RGB` and uses the type to adjust available settings (app-observed).",
  },
  {
    parameter: "HardwareVersion",
    type: "String",
    verified: false,
    callback: async (api, param) => {
      await api.HardwareVersion(param);
    },
    documentation: "Hardware revision/version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "IdleSleepTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.IdleSleepTime(parseInt(param));
    },
    documentation:
      "Idle duration before automatic sleep, likely distinct from the general `SleepTime`; units and exact behavior are undocumented (inferred).",
  },
  {
    parameter: "LightningMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.LightningMode(parseBoolean(param));
    },
    documentation: "Enable a lightning-themed effect/mode (inferred).",
  },
  {
    parameter: "Lockup",
    type: "boolean",
    verified: true,
    callback: async (api, param) => {
      await api.Lockup(parseBoolean(param));
    },
    documentation: "play the lockup sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "LockupStart",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Lockup(true);
    },
    documentation: "Start the lockup sound/effect.",
  },
  {
    parameter: "LockupStop",
    type: "none",
    verified: true,
    callback: async (api) => {
      await api.Lockup(false);
    },
    documentation: "Stop the lockup sound/effect.",
  },
  {
    parameter: "MainBlade",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.MainBlade(parseBoolean(param));
    },
    documentation: "Main-blade enable/status flag (inferred; exact use is not visible in the dump).",
  },
  {
    parameter: "MainBladeLength",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.MainBladeLength(parseInt(param));
    },
    documentation: "Configured length of the main blade; blade-length adjustment is listed as an app function.",
  },
  {
    parameter: "Matrix",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.Matrix(parseBoolean(param));
    },
    documentation:
      "Matrix-related feature/mode flag; its exact meaning and supported hardware are not identified in the dump.",
  },
  {
    parameter: "MotionControl",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.MotionControl(parseBoolean(param));
    },
    documentation:
      "Master enable/disable for motion controls; the manufacturer confirms motion control is configurable.",
  },
  {
    parameter: "MotorSpeed",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.MotorSpeed(parseInt(param));
    },
    documentation: "Numeric motor-speed setting; the source does not identify the motor behavior or scale.",
  },
  {
    parameter: "OffTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.OffTime(parseInt(param));
    },
    documentation:
      "Timing value associated with an “off” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "OnTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.OnTime(parseInt(param));
    },
    documentation:
      "Timing value associated with an “on” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "Power",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.Power(parseInt(param));
    },
    documentation: "Numeric power-related setting; its precise meaning and scale are not established by the source.",
  },
  {
    parameter: "PowerOn",
    type: "boolean",
    verified: true,
    documentation: "Switch on or off the blade. values 0 or 1",
    callback: async (api, param) => {
      await api.PowerOn(parseBoolean(param));
    },
  },
  {
    parameter: "LightOn",
    type: "none",
    verified: true,
    documentation: "Switch on the blade.",
    callback: async (api) => {
      await api.PowerOn(true);
    },
  },
  {
    parameter: "LightOff",
    type: "none",
    verified: true,
    documentation: "Switch off the blade.",
    callback: async (api) => {
      await api.PowerOn(false);
    },
  },
  {
    parameter: "PreonTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.PreonTime(parseInt(param));
    },
    documentation:
      "Timing value associated with the pre-ignition/pre-on effect; units and exact timing point are undocumented (inferred).",
  },
  {
    parameter: "PullPushSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.PullPushSwitchOn(parseBoolean(param));
    },
    documentation: "Enable a pull-then-push motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PullSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.PullSensitivity(parseInt(param));
    },
    documentation: "Sensitivity threshold for pull-related motion recognition (inferred).",
  },
  {
    parameter: "PushPullSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.PushPullSwitchOn(parseBoolean(param));
    },
    documentation: "Enable a push-then-pull motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PushSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.PushSensitivity(parseInt(param));
    },
    documentation: "Sensitivity threshold for push-related motion recognition (inferred).",
  },
  {
    parameter: "Reset",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.Reset(parseBoolean(param));
    },
    documentation:
      "Reset command. The app writes `true` after changing `SoftwareType`; the exact reset scope is firmware-specific. The manufacturer separately lists one-key factory reset as a feature.",
  },
  {
    parameter: "SaveCfg",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.SaveCfg(parseBoolean(param));
    },
    documentation:
      "Likely command to persist the current configuration; usage is not shown in the available app source (inferred from the name).",
  },
  {
    parameter: "SideBlade",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.SideBlade(parseBoolean(param));
    },
    documentation: "Enable/disable a secondary or side blade (inferred; likely hardware-dependent).",
  },
  {
    parameter: "SideBladeDelay",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SideBladeDelay(parseInt(param));
    },
    documentation:
      "Delay associated with the side blade, likely its ignition timing; units/behavior are undocumented (inferred).",
  },
  {
    parameter: "SideBladeLength",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SideBladeLength(parseInt(param));
    },
    documentation: "Configured length of the side blade (inferred).",
  },
  {
    parameter: "SleepTime",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SleepTime(parseInt(param));
    },
    documentation:
      "Time value related to sleep behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "SmoothColorChanging",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.SmoothColorChanging(parseBoolean(param));
    },
    documentation: "Enable smoother color transitions (inferred from the name; exact mode behavior is undocumented).",
  },
  {
    parameter: "SoftwareType",
    type: "String",
    verified: false,
    callback: async (api, param) => {
      await api.SoftwareType(param);
    },
    documentation:
      "Software/operating type selection. The app offers Pixel/RGB choices, writes this value, then sends `Reset` (app-observed).",
  },
  {
    parameter: "SoftwareVersion",
    type: "String",
    verified: false,
    callback: async (api, param) => {
      await api.SoftwareVersion(param);
    },
    documentation: "Installed saber software/firmware version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "SwingSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SwingSensitivity(parseInt(param));
    },
    documentation: "Sensitivity threshold for swing recognition (inferred).",
  },
  {
    parameter: "SwingSoundSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SwingSoundSensitivity(parseInt(param));
    },
    documentation: "Sensitivity/threshold for swing-related sound response; exact scale is undocumented (inferred).",
  },
  {
    parameter: "SwingSoundSensitivityTotalCount",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.SwingSoundSensitivityTotalCount(parseInt(param));
    },
    documentation:
      "Additional model field associated by name with swing-sound sensitivity; it is not in `Type` and no usage clarifies whether this is a limit, count, or range.",
  },
  {
    parameter: "SwingSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.SwingSwitchOn(parseBoolean(param));
    },
    documentation: "Enable swing-motion activation, likely swing-to-ignite (inferred).",
  },
  {
    parameter: "TorchMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.TorchMode(parseBoolean(param));
    },
    documentation: "Enable a torch/flashlight mode (inferred).",
  },
  {
    parameter: "TotalBlaster",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalBlaster(parseInt(param));
    },
    documentation: "Number of available blaster variants (inferred).",
  },
  {
    parameter: "TotalClash",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalClash(parseInt(param));
    },
    documentation: "Number of available clash/impact variants (inferred).",
  },
  {
    parameter: "TotalDrag",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalDrag(parseInt(param));
    },
    documentation: "Number of available drag variants (inferred).",
  },
  {
    parameter: "TotalForce",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalForce(parseInt(param));
    },
    documentation: "Number of available Force variants (inferred).",
  },
  {
    parameter: "TotalLightEffect",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalLightEffect(parseInt(param));
    },
    documentation: "Number of available light/blade effect presets (inferred).",
  },
  {
    parameter: "TotalLockup",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalLockup(parseInt(param));
    },
    documentation: "Number of available lockup variants (inferred).",
  },
  {
    parameter: "TotalMode",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalMode(parseInt(param));
    },
    documentation: "Number of available operating modes (inferred).",
  },
  {
    parameter: "TotalPostOff",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalPostOff(parseInt(param));
    },
    documentation: "Number of available post-shutdown variants (inferred).",
  },
  {
    parameter: "TotalSoundPackage",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TotalSoundPackage(parseInt(param));
    },
    documentation: "Number of available sound packages/fonts (inferred from the paired current/total fields).",
  },
  {
    parameter: "TwistOffSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.TwistOffSwitchOn(parseBoolean(param));
    },
    documentation: "Enable twisting to turn the saber off (inferred).",
  },
  {
    parameter: "TwistOnSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.TwistOnSwitchOn(parseBoolean(param));
    },
    documentation:
      "Enable twisting to turn the saber on (inferred; consistent with the manufacturer's listed motion-ignition features).",
  },
  {
    parameter: "TwistSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => {
      await api.TwistSensitivity(parseInt(param));
    },
    documentation: "Sensitivity threshold for twist recognition (inferred).",
  },
  {
    parameter: "VelocityMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => {
      await api.VelocityMode(parseBoolean(param));
    },
    documentation:
      "Enable a velocity-responsive mode; the exact effect on sound or blade behavior is undocumented (inferred).",
  },
  {
    parameter: "Volume",
    type: "int",
    verified: true,
    documentation: "Saber audio volume. integer range 0-100",
    callback: async (api, param) => {
      await api.Volume(parseInt(param));
    },
  },
];
