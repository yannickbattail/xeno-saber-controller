export type ParameterType = "String" | "boolean" | "int" | "Boolean" | "JSONArray";

export type ParameterDef = {
  parameter: string;
  type: ParameterType;
  verified: boolean;
  documentation: string;
};

export const PARAMETERS: ParameterDef[] = [
  {
    parameter: "Authorize",
    type: "String",
    verified: true,
    documentation: "I used in the Authorization step an also `HandShake`. You dont need to use it.",
  },
  {
    parameter: "AwakenTime",
    type: "int",
    verified: false,
    documentation:
      "Time value related to waking/awakening behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "BackgroundColor",
    type: "String",
    verified: true,
    documentation:
      "change the color of the balde. take an array of 3 integer range 0-255: red, green, blue. ex: [200,0,255]",
  },
  {
    parameter: "BattleMode",
    type: "boolean",
    verified: false,
    documentation: "Enable a battle/combat mode; exact behavior depends on the saber firmware (inferred).",
  },
  {
    parameter: "BGMOn",
    type: "boolean",
    verified: false,
    documentation:
      "Enable/disable background music playback (inferred; the sound enum includes a `track`/background-music event).",
  },
  { parameter: "Blaster", type: "boolean", verified: true, documentation: "play sound/effect. value 1 (0 do nothing)" },
  {
    parameter: "BlasterMode",
    type: "boolean",
    verified: false,
    documentation:
      "Enable a blaster-style blade/operating mode; the manufacturer lists this among supported blade modes.",
  },
  {
    parameter: "BlockMode",
    type: "boolean",
    verified: false,
    documentation: "Enable a blocking/deflection effect mode (inferred).",
  },
  {
    parameter: "Brightness",
    type: "int",
    verified: false,
    documentation: "Blade brightness level; the manufacturer lists brightness adjustment as an app function.",
  },
  {
    parameter: "ButtonNum",
    type: "int",
    verified: false,
    documentation:
      "Number of saber buttons; the settings screen maps `1` and `2` to single- and dual-button layouts (app-observed).",
  },
  {
    parameter: "Clash",
    type: "boolean",
    verified: true,
    documentation: "play clash/impact sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "ClashOn",
    type: "boolean",
    verified: false,
    documentation: "Likely enable flash-on-clash behavior, distinct from the `Clash` sound/effect toggle (inferred).",
  },
  {
    parameter: "ClashSensitivity",
    type: "int",
    verified: false,
    documentation:
      "Sensitivity/threshold for detecting blade impacts or clashes; the exact scale is undocumented (inferred).",
  },
  {
    parameter: "Countdown",
    type: "boolean",
    verified: false,
    documentation:
      "Enable/disable a countdown feature; what it counts down to is not established by the source (inferred).",
  },
  {
    parameter: "CurrentBlaster",
    type: "int",
    verified: false,
    documentation: "Selected blaster sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentClash",
    type: "int",
    verified: false,
    documentation: "Selected clash/impact sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentDrag",
    type: "int",
    verified: false,
    documentation: "Selected drag sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentForce",
    type: "int",
    verified: false,
    documentation: "Selected Force sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentLightEffect",
    type: "int",
    verified: false,
    documentation: "Selected light/blade effect preset index (inferred).",
  },
  {
    parameter: "CurrentLockup",
    type: "int",
    verified: false,
    documentation: "Selected lockup sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentMode",
    type: "int",
    verified: false,
    documentation:
      "Currently selected operating mode index; the exact mode list is not documented in this field (inferred).",
  },
  {
    parameter: "CurrentPostOff",
    type: "int",
    verified: false,
    documentation:
      "Selected post-shutdown tail sound/effect variant index (inferred from the `postoff` event name in the sound enum).",
  },
  {
    parameter: "CurrentSoundPackageNo",
    type: "int",
    verified: false,
    documentation:
      "Index of the selected sound package/font; the model uses it as a fallback display number for the font name (app-observed).",
  },
  {
    parameter: "Drag",
    type: "boolean",
    verified: true,
    documentation: "play the drag sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "FastColorChanging",
    type: "boolean",
    verified: false,
    documentation:
      "Enable fast color-changing behavior (manufacturer describes fast color changing as a supported feature).",
  },
  {
    parameter: "FileID",
    type: "JSONArray",
    verified: false,
    documentation:
      "Identifier for the active custom function/profile file. The function screen updates it after a function upload (app-observed).",
  },
  {
    parameter: "fontname",
    type: "String",
    verified: false,
    documentation:
      "Display name of the current sound font/package; if empty, the model falls back to the current package number plus one (app-observed).",
  },
  {
    parameter: "Force",
    type: "boolean",
    verified: true,
    documentation: "play the Force sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "GhostMode",
    type: "boolean",
    verified: false,
    documentation: "Enable the board's Ghost blade/operating mode; visual behavior is firmware-specific.",
  },
  {
    parameter: "HardwareType",
    type: "String",
    verified: false,
    documentation:
      "Hardware/blade type. The settings screen displays `Pixel` or `RGB` and uses the type to adjust available settings (app-observed).",
  },
  {
    parameter: "HardwareVersion",
    type: "String",
    verified: false,
    documentation: "Hardware revision/version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "IdleSleepTime",
    type: "int",
    verified: false,
    documentation:
      "Idle duration before automatic sleep, likely distinct from the general `SleepTime`; units and exact behavior are undocumented (inferred).",
  },
  {
    parameter: "LightningMode",
    type: "boolean",
    verified: false,
    documentation: "Enable a lightning-themed effect/mode (inferred).",
  },
  {
    parameter: "Lockup",
    type: "boolean",
    verified: true,
    documentation: "play the lockup sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "MainBlade",
    type: "boolean",
    verified: false,
    documentation: "Main-blade enable/status flag (inferred; exact use is not visible in the dump).",
  },
  {
    parameter: "MainBladeLength",
    type: "int",
    verified: false,
    documentation: "Configured length of the main blade; blade-length adjustment is listed as an app function.",
  },
  {
    parameter: "Matrix",
    type: "boolean",
    verified: false,
    documentation:
      "Matrix-related feature/mode flag; its exact meaning and supported hardware are not identified in the dump.",
  },
  {
    parameter: "MotionControl",
    type: "boolean",
    verified: false,
    documentation:
      "Master enable/disable for motion controls; the manufacturer confirms motion control is configurable.",
  },
  {
    parameter: "MotorSpeed",
    type: "int",
    verified: false,
    documentation: "Numeric motor-speed setting; the source does not identify the motor behavior or scale.",
  },
  {
    parameter: "OffTime",
    type: "int",
    verified: false,
    documentation:
      "Timing value associated with an “off” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "OnTime",
    type: "int",
    verified: false,
    documentation:
      "Timing value associated with an “on” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "Power",
    type: "int",
    verified: false,
    documentation: "Numeric power-related setting; its precise meaning and scale are not established by the source.",
  },
  { parameter: "PowerOn", type: "boolean", verified: true, documentation: "Switch on or off the blade. values 0 or 1" },
  {
    parameter: "PreonTime",
    type: "int",
    verified: false,
    documentation:
      "Timing value associated with the pre-ignition/pre-on effect; units and exact timing point are undocumented (inferred).",
  },
  {
    parameter: "PullPushSwitchOn",
    type: "boolean",
    verified: false,
    documentation: "Enable a pull-then-push motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PullSensitivity",
    type: "int",
    verified: false,
    documentation: "Sensitivity threshold for pull-related motion recognition (inferred).",
  },
  {
    parameter: "PushPullSwitchOn",
    type: "boolean",
    verified: false,
    documentation: "Enable a push-then-pull motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PushSensitivity",
    type: "int",
    verified: false,
    documentation: "Sensitivity threshold for push-related motion recognition (inferred).",
  },
  {
    parameter: "Reset",
    type: "boolean",
    verified: false,
    documentation:
      "Reset command. The app writes `true` after changing `SoftwareType`; the exact reset scope is firmware-specific. The manufacturer separately lists one-key factory reset as a feature.",
  },
  {
    parameter: "SaveCfg",
    type: "boolean",
    verified: false,
    documentation:
      "Likely command to persist the current configuration; usage is not shown in the available app source (inferred from the name).",
  },
  {
    parameter: "SideBlade",
    type: "Boolean",
    verified: false,
    documentation: "Enable/disable a secondary or side blade (inferred; likely hardware-dependent).",
  },
  {
    parameter: "SideBladeDelay",
    type: "int",
    verified: false,
    documentation:
      "Delay associated with the side blade, likely its ignition timing; units/behavior are undocumented (inferred).",
  },
  {
    parameter: "SideBladeLength",
    type: "int",
    verified: false,
    documentation: "Configured length of the side blade (inferred).",
  },
  {
    parameter: "SleepTime",
    type: "int",
    verified: false,
    documentation:
      "Time value related to sleep behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "SmoothColorChanging",
    type: "boolean",
    verified: false,
    documentation: "Enable smoother color transitions (inferred from the name; exact mode behavior is undocumented).",
  },
  {
    parameter: "SoftwareType",
    type: "String",
    verified: false,
    documentation:
      "Software/operating type selection. The app offers Pixel/RGB choices, writes this value, then sends `Reset` (app-observed).",
  },
  {
    parameter: "SoftwareVersion",
    type: "String",
    verified: false,
    documentation: "Installed saber software/firmware version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "SwingSensitivity",
    type: "int",
    verified: false,
    documentation: "Sensitivity threshold for swing recognition (inferred).",
  },
  {
    parameter: "SwingSoundSensitivity",
    type: "int",
    verified: false,
    documentation: "Sensitivity/threshold for swing-related sound response; exact scale is undocumented (inferred).",
  },
  {
    parameter: "SwingSoundSensitivityTotalCount",
    type: "int",
    verified: false,
    documentation:
      "Additional model field associated by name with swing-sound sensitivity; it is not in `Type` and no usage clarifies whether this is a limit, count, or range.",
  },
  {
    parameter: "SwingSwitchOn",
    type: "boolean",
    verified: false,
    documentation: "Enable swing-motion activation, likely swing-to-ignite (inferred).",
  },
  {
    parameter: "TorchMode",
    type: "boolean",
    verified: false,
    documentation: "Enable a torch/flashlight mode (inferred).",
  },
  {
    parameter: "TotalBlaster",
    type: "int",
    verified: false,
    documentation: "Number of available blaster variants (inferred).",
  },
  {
    parameter: "TotalClash",
    type: "int",
    verified: false,
    documentation: "Number of available clash/impact variants (inferred).",
  },
  {
    parameter: "TotalDrag",
    type: "int",
    verified: false,
    documentation: "Number of available drag variants (inferred).",
  },
  {
    parameter: "TotalForce",
    type: "int",
    verified: false,
    documentation: "Number of available Force variants (inferred).",
  },
  {
    parameter: "TotalLightEffect",
    type: "int",
    verified: false,
    documentation: "Number of available light/blade effect presets (inferred).",
  },
  {
    parameter: "TotalLockup",
    type: "int",
    verified: false,
    documentation: "Number of available lockup variants (inferred).",
  },
  {
    parameter: "TotalMode",
    type: "int",
    verified: false,
    documentation: "Number of available operating modes (inferred).",
  },
  {
    parameter: "TotalPostOff",
    type: "int",
    verified: false,
    documentation: "Number of available post-shutdown variants (inferred).",
  },
  {
    parameter: "TotalSoundPackage",
    type: "int",
    verified: false,
    documentation: "Number of available sound packages/fonts (inferred from the paired current/total fields).",
  },
  {
    parameter: "TwistOffSwitchOn",
    type: "boolean",
    verified: false,
    documentation: "Enable twisting to turn the saber off (inferred).",
  },
  {
    parameter: "TwistOnSwitchOn",
    type: "boolean",
    verified: false,
    documentation:
      "Enable twisting to turn the saber on (inferred; consistent with the manufacturer's listed motion-ignition features).",
  },
  {
    parameter: "TwistSensitivity",
    type: "int",
    verified: false,
    documentation: "Sensitivity threshold for twist recognition (inferred).",
  },
  {
    parameter: "VelocityMode",
    type: "boolean",
    verified: false,
    documentation:
      "Enable a velocity-responsive mode; the exact effect on sound or blade behavior is undocumented (inferred).",
  },
  { parameter: "Volume", type: "int", verified: true, documentation: "Saber audio volume. integer range 0-100" },
];
