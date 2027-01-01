import {SaberApi} from "./saberApi.js";
import {CommandDef} from "./saberController.js";

export type ParameterType = "String" | "boolean" | "int" | "JSONArray";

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
    callback: async (api, param) => { await api.setAuthorize(param); },
    documentation: "I used in the Authorization step an also `HandShake`. You dont need to use it.",
  },
  {
    parameter: "AwakenTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setAwakenTime(parseInt(param)); },
    documentation:
      "Time value related to waking/awakening behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "BackgroundColor",
    type: "String",
    verified: true,
    callback: async (api, param) => { await api.setBackgroundColor(param); },
    documentation:
      "change the color of the blade. take an array of 3 integer range 0-255: red, green, blue. ex: [200,0,255]",
  },
  {
    parameter: "BattleMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setBattleMode(parseBoolean(param)); },
    documentation: "Enable a battle/combat mode; exact behavior depends on the saber firmware (inferred).",
  },
  {
    parameter: "BGMOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setBGMOn(parseBoolean(param)); },
    documentation:
      "Enable/disable background music playback (inferred; the sound enum includes a `track`/background-music event).",
  },
  {
    parameter: "Blaster",
    type: "boolean",
    verified: true,
    documentation: "play sound/effect. value 1 (0 do nothing)",
    callback: async (api, param) => { await api.setBlaster(parseBoolean(param))}
  },
  {
    parameter: "BlasterMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setBlasterMode(parseBoolean(param)); },
    documentation:
      "Enable a blaster-style blade/operating mode; the manufacturer lists this among supported blade modes.",
  },
  {
    parameter: "BlockMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setBlockMode(parseBoolean(param)); },
    documentation: "Enable a blocking/deflection effect mode (inferred).",
  },
  {
    parameter: "Brightness",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setBrightness(parseInt(param)); },
    documentation: "Blade brightness level; the manufacturer lists brightness adjustment as an app function.",
  },
  {
    parameter: "ButtonNum",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setButtonNum(parseInt(param)); },
    documentation:
      "Number of saber buttons; the settings screen maps `1` and `2` to single- and dual-button layouts (app-observed).",
  },
  {
    parameter: "Clash",
    type: "boolean",
    verified: true,
    callback: async (api, param) => { await api.setClash(parseBoolean(param)); },
    documentation: "play clash/impact sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "ClashOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setClashOn(parseBoolean(param)); },
    documentation: "Likely enable flash-on-clash behavior, distinct from the `Clash` sound/effect toggle (inferred).",
  },
  {
    parameter: "ClashSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setClashSensitivity(parseInt(param)); },
    documentation:
      "Sensitivity/threshold for detecting blade impacts or clashes; the exact scale is undocumented (inferred).",
  },
  {
    parameter: "Countdown",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setCountdown(parseBoolean(param)); },
    documentation:
      "Enable/disable a countdown feature; what it counts down to is not established by the source (inferred).",
  },
  {
    parameter: "CurrentBlaster",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentBlaster(parseInt(param)); },
    documentation: "Selected blaster sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentClash",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentClash(parseInt(param)); },
    documentation: "Selected clash/impact sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentDrag",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentDrag(parseInt(param)); },
    documentation: "Selected drag sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentForce",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentForce(parseInt(param)); },
    documentation: "Selected Force sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentLightEffect",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentLightEffect(parseInt(param)); },
    documentation: "Selected light/blade effect preset index (inferred).",
  },
  {
    parameter: "CurrentLockup",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentLockup(parseInt(param)); },
    documentation: "Selected lockup sound/effect variant index (inferred).",
  },
  {
    parameter: "CurrentMode",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentMode(parseInt(param)); },
    documentation:
      "Currently selected operating mode index; the exact mode list is not documented in this field (inferred).",
  },
  {
    parameter: "CurrentPostOff",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentPostOff(parseInt(param)); },
    documentation:
      "Selected post-shutdown tail sound/effect variant index (inferred from the `postoff` event name in the sound enum).",
  },
  {
    parameter: "CurrentSoundPackageNo",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setCurrentSoundPackageNo(parseInt(param)); },
    documentation:
      "Index of the selected sound package/font; the model uses it as a fallback display number for the font name (app-observed).",
  },
  {
    parameter: "Drag",
    type: "boolean",
    verified: true,
    callback: async (api, param) => { await api.setDrag(parseBoolean(param)); },
    documentation: "play the drag sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "FastColorChanging",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setFastColorChanging(parseBoolean(param)); },
    documentation:
      "Enable fast color-changing behavior (manufacturer describes fast color changing as a supported feature).",
  },
  {
    parameter: "FileID",
    type: "JSONArray",
    verified: false,
    callback: async (api, param) => { await api.setFileID(JSON.parse(param) as unknown[]); },
    documentation:
      "Identifier for the active custom function/profile file. The function screen updates it after a function upload (app-observed).",
  },
  {
    parameter: "fontname",
    type: "String",
    verified: false,
    callback: async (api, param) => { await api.setFontname(param); },
    documentation:
      "Display name of the current sound font/package; if empty, the model falls back to the current package number plus one (app-observed).",
  },
  {
    parameter: "Force",
    type: "boolean",
    verified: true,
    callback: async (api, param) => { await api.setForce(parseBoolean(param)); },
    documentation: "play the Force sound/effect. value 1 (0 do nothing)",
  },
  {
    parameter: "GhostMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setGhostMode(parseBoolean(param)); },
    documentation: "Enable the board's Ghost blade/operating mode; visual behavior is firmware-specific.",
  },
  {
    parameter: "HardwareType",
    type: "String",
    verified: false,
    callback: async (api, param) => { await api.setHardwareType(param); },
    documentation:
      "Hardware/blade type. The settings screen displays `Pixel` or `RGB` and uses the type to adjust available settings (app-observed).",
  },
  {
    parameter: "HardwareVersion",
    type: "String",
    verified: false,
    callback: async (api, param) => { await api.setHardwareVersion(param); },
    documentation: "Hardware revision/version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "IdleSleepTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setIdleSleepTime(parseInt(param)); },
    documentation:
      "Idle duration before automatic sleep, likely distinct from the general `SleepTime`; units and exact behavior are undocumented (inferred).",
  },
  {
    parameter: "LightningMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setLightningMode(parseBoolean(param)); },
    documentation: "Enable a lightning-themed effect/mode (inferred).",
  },
  {
    parameter: "Lockup",
    type: "boolean",
    verified: true,
    callback: async (api, param) => { await api.setLockup(parseBoolean(param)); },
    documentation: "play the lockup sound/effect. value 1 start the effect, value 0 stop it",
  },
  {
    parameter: "MainBlade",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setMainBlade(parseBoolean(param)); },
    documentation: "Main-blade enable/status flag (inferred; exact use is not visible in the dump).",
  },
  {
    parameter: "MainBladeLength",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setMainBladeLength(parseInt(param)); },
    documentation: "Configured length of the main blade; blade-length adjustment is listed as an app function.",
  },
  {
    parameter: "Matrix",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setMatrix(parseBoolean(param)); },
    documentation:
      "Matrix-related feature/mode flag; its exact meaning and supported hardware are not identified in the dump.",
  },
  {
    parameter: "MotionControl",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setMotionControl(parseBoolean(param)); },
    documentation:
      "Master enable/disable for motion controls; the manufacturer confirms motion control is configurable.",
  },
  {
    parameter: "MotorSpeed",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setMotorSpeed(parseInt(param)); },
    documentation: "Numeric motor-speed setting; the source does not identify the motor behavior or scale.",
  },
  {
    parameter: "OffTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setOffTime(parseInt(param)); },
    documentation:
      "Timing value associated with an “off” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "OnTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setOnTime(parseInt(param)); },
    documentation:
      "Timing value associated with an “on” action/effect; units and precise meaning are undocumented (inferred).",
  },
  {
    parameter: "Power",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setPower(parseInt(param)); },
    documentation: "Numeric power-related setting; its precise meaning and scale are not established by the source.",
  },
  {
    parameter: "PowerOn",
    type: "boolean",
    verified: true,
    documentation: "Switch on or off the blade. values 0 or 1",
    callback: async (api, param) => { await api.setPowerOn(parseBoolean(param)); },
  },
  {
    parameter: "PreonTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setPreonTime(parseInt(param)); },
    documentation:
      "Timing value associated with the pre-ignition/pre-on effect; units and exact timing point are undocumented (inferred).",
  },
  {
    parameter: "PullPushSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setPullPushSwitchOn(parseBoolean(param)); },
    documentation: "Enable a pull-then-push motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PullSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setPullSensitivity(parseInt(param)); },
    documentation: "Sensitivity threshold for pull-related motion recognition (inferred).",
  },
  {
    parameter: "PushPullSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setPushPullSwitchOn(parseBoolean(param)); },
    documentation: "Enable a push-then-pull motion gesture (inferred; the specific saber action is not shown).",
  },
  {
    parameter: "PushSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setPushSensitivity(parseInt(param)); },
    documentation: "Sensitivity threshold for push-related motion recognition (inferred).",
  },
  {
    parameter: "Reset",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setReset(parseBoolean(param)); },
    documentation:
      "Reset command. The app writes `true` after changing `SoftwareType`; the exact reset scope is firmware-specific. The manufacturer separately lists one-key factory reset as a feature.",
  },
  {
    parameter: "SaveCfg",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setSaveCfg(parseBoolean(param)); },
    documentation:
      "Likely command to persist the current configuration; usage is not shown in the available app source (inferred from the name).",
  },
  {
    parameter: "SideBlade",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setSideBlade(parseBoolean(param)); },
    documentation: "Enable/disable a secondary or side blade (inferred; likely hardware-dependent).",
  },
  {
    parameter: "SideBladeDelay",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSideBladeDelay(parseInt(param)); },
    documentation:
      "Delay associated with the side blade, likely its ignition timing; units/behavior are undocumented (inferred).",
  },
  {
    parameter: "SideBladeLength",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSideBladeLength(parseInt(param)); },
    documentation: "Configured length of the side blade (inferred).",
  },
  {
    parameter: "SleepTime",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSleepTime(parseInt(param)); },
    documentation:
      "Time value related to sleep behavior; the trigger and units are not clear from the dump (inferred).",
  },
  {
    parameter: "SmoothColorChanging",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setSmoothColorChanging(parseBoolean(param)); },
    documentation: "Enable smoother color transitions (inferred from the name; exact mode behavior is undocumented).",
  },
  {
    parameter: "SoftwareType",
    type: "String",
    verified: false,
    callback: async (api, param) => { await api.setSoftwareType(param); },
    documentation:
      "Software/operating type selection. The app offers Pixel/RGB choices, writes this value, then sends `Reset` (app-observed).",
  },
  {
    parameter: "SoftwareVersion",
    type: "String",
    verified: false,
    callback: async (api, param) => { await api.setSoftwareVersion(param); },
    documentation: "Installed saber software/firmware version shown in the device settings screen (app-observed).",
  },
  {
    parameter: "SwingSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSwingSensitivity(parseInt(param)); },
    documentation: "Sensitivity threshold for swing recognition (inferred).",
  },
  {
    parameter: "SwingSoundSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSwingSoundSensitivity(parseInt(param)); },
    documentation: "Sensitivity/threshold for swing-related sound response; exact scale is undocumented (inferred).",
  },
  {
    parameter: "SwingSoundSensitivityTotalCount",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setSwingSoundSensitivityTotalCount(parseInt(param)); },
    documentation:
      "Additional model field associated by name with swing-sound sensitivity; it is not in `Type` and no usage clarifies whether this is a limit, count, or range.",
  },
  {
    parameter: "SwingSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setSwingSwitchOn(parseBoolean(param)); },
    documentation: "Enable swing-motion activation, likely swing-to-ignite (inferred).",
  },
  {
    parameter: "TorchMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setTorchMode(parseBoolean(param)); },
    documentation: "Enable a torch/flashlight mode (inferred).",
  },
  {
    parameter: "TotalBlaster",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalBlaster(parseInt(param)); },
    documentation: "Number of available blaster variants (inferred).",
  },
  {
    parameter: "TotalClash",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalClash(parseInt(param)); },
    documentation: "Number of available clash/impact variants (inferred).",
  },
  {
    parameter: "TotalDrag",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalDrag(parseInt(param)); },
    documentation: "Number of available drag variants (inferred).",
  },
  {
    parameter: "TotalForce",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalForce(parseInt(param)); },
    documentation: "Number of available Force variants (inferred).",
  },
  {
    parameter: "TotalLightEffect",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalLightEffect(parseInt(param)); },
    documentation: "Number of available light/blade effect presets (inferred).",
  },
  {
    parameter: "TotalLockup",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalLockup(parseInt(param)); },
    documentation: "Number of available lockup variants (inferred).",
  },
  {
    parameter: "TotalMode",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalMode(parseInt(param)); },
    documentation: "Number of available operating modes (inferred).",
  },
  {
    parameter: "TotalPostOff",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalPostOff(parseInt(param)); },
    documentation: "Number of available post-shutdown variants (inferred).",
  },
  {
    parameter: "TotalSoundPackage",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTotalSoundPackage(parseInt(param)); },
    documentation: "Number of available sound packages/fonts (inferred from the paired current/total fields).",
  },
  {
    parameter: "TwistOffSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setTwistOffSwitchOn(parseBoolean(param)); },
    documentation: "Enable twisting to turn the saber off (inferred).",
  },
  {
    parameter: "TwistOnSwitchOn",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setTwistOnSwitchOn(parseBoolean(param)); },
    documentation:
      "Enable twisting to turn the saber on (inferred; consistent with the manufacturer's listed motion-ignition features).",
  },
  {
    parameter: "TwistSensitivity",
    type: "int",
    verified: false,
    callback: async (api, param) => { await api.setTwistSensitivity(parseInt(param)); },
    documentation: "Sensitivity threshold for twist recognition (inferred).",
  },
  {
    parameter: "VelocityMode",
    type: "boolean",
    verified: false,
    callback: async (api, param) => { await api.setVelocityMode(parseBoolean(param)); },
    documentation:
      "Enable a velocity-responsive mode; the exact effect on sound or blade behavior is undocumented (inferred).",
  },
  {
    parameter: "Volume",
    type: "int",
    verified: true,
    documentation: "Saber audio volume. integer range 0-100",
    callback: async (api, param) => { await api.setVolume(parseInt(param))}
  },
];
