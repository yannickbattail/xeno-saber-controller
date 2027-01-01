import { DeviceCommunication } from "./deviceCommunication.js";

export class SaberApi {
  constructor(private readonly device: DeviceCommunication) {
  }

  /** I used in the Authorization step an also `HandShake`. You dont need to use it. */
  setAuthorize(value: string): Promise<void> {
    return this.send("Authorize", value);
  }

  /**
   * Time value related to waking/awakening behavior; the trigger and units are not clear from the dump (inferred).
   * @deprecated This parameter is unverified.
   */
  setAwakenTime(value: number): Promise<void> {
    return this.send("AwakenTime", value);
  }

  /** change the color of the balde. take an array of 3 integer range 0-255: red, green, blue. ex: [200,0,255] */
  setBackgroundColor(value: string): Promise<void> {
    return this.send("BackgroundColor", value);
  }

  /**
   * Enable a battle/combat mode; exact behavior depends on the saber firmware (inferred).
   * @deprecated This parameter is unverified.
   */
  setBattleMode(value: boolean): Promise<void> {
    return this.send("BattleMode", value);
  }

  /**
   * Enable/disable background music playback (inferred; the sound enum includes a `track`/background-music event).
   * @deprecated This parameter is unverified.
   */
  setBGMOn(value: boolean): Promise<void> {
    return this.send("BGMOn", value);
  }

  /** play sound/effect. value 1 (0 do nothing) */
  setBlaster(value: boolean): Promise<void> {
    return this.send("Blaster", value);
  }

  /**
   * Enable a blaster-style blade/operating mode; the manufacturer lists this among supported blade modes.
   * @deprecated This parameter is unverified.
   */
  setBlasterMode(value: boolean): Promise<void> {
    return this.send("BlasterMode", value);
  }

  /**
   * Enable a blocking/deflection effect mode (inferred).
   * @deprecated This parameter is unverified.
   */
  setBlockMode(value: boolean): Promise<void> {
    return this.send("BlockMode", value);
  }

  /**
   * Blade brightness level; the manufacturer lists brightness adjustment as an app function.
   * @deprecated This parameter is unverified.
   */
  setBrightness(value: number): Promise<void> {
    return this.send("Brightness", value);
  }

  /**
   * Number of saber buttons; the settings screen maps `1` and `2` to single- and dual-button layouts (app-observed).
   * @deprecated This parameter is unverified.
   */
  setButtonNum(value: number): Promise<void> {
    return this.send("ButtonNum", value);
  }

  /** play clash/impact sound/effect. value 1 (0 do nothing) */
  setClash(value: boolean): Promise<void> {
    return this.send("Clash", value);
  }

  /**
   * Likely enable flash-on-clash behavior, distinct from the `Clash` sound/effect toggle (inferred).
   * @deprecated This parameter is unverified.
   */
  setClashOn(value: boolean): Promise<void> {
    return this.send("ClashOn", value);
  }

  /**
   * Sensitivity/threshold for detecting blade impacts or clashes; the exact scale is undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setClashSensitivity(value: number): Promise<void> {
    return this.send("ClashSensitivity", value);
  }

  /**
   * Enable/disable a countdown feature; what it counts down to is not established by the source (inferred).
   * @deprecated This parameter is unverified.
   */
  setCountdown(value: boolean): Promise<void> {
    return this.send("Countdown", value);
  }

  /**
   * Selected blaster sound/effect variant index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentBlaster(value: number): Promise<void> {
    return this.send("CurrentBlaster", value);
  }

  /**
   * Selected clash/impact sound/effect variant index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentClash(value: number): Promise<void> {
    return this.send("CurrentClash", value);
  }

  /**
   * Selected drag sound/effect variant index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentDrag(value: number): Promise<void> {
    return this.send("CurrentDrag", value);
  }

  /**
   * Selected Force sound/effect variant index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentForce(value: number): Promise<void> {
    return this.send("CurrentForce", value);
  }

  /**
   * Selected light/blade effect preset index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentLightEffect(value: number): Promise<void> {
    return this.send("CurrentLightEffect", value);
  }

  /**
   * Selected lockup sound/effect variant index (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentLockup(value: number): Promise<void> {
    return this.send("CurrentLockup", value);
  }

  /**
   * Currently selected operating mode index; the exact mode list is not documented in this field (inferred).
   * @deprecated This parameter is unverified.
   */
  setCurrentMode(value: number): Promise<void> {
    return this.send("CurrentMode", value);
  }

  /**
   * Selected post-shutdown tail sound/effect variant index (inferred from the `postoff` event name in the sound enum).
   * @deprecated This parameter is unverified.
   */
  setCurrentPostOff(value: number): Promise<void> {
    return this.send("CurrentPostOff", value);
  }

  /**
   * Index of the selected sound package/font; the model uses it as a fallback display number for the font name (app-observed).
   * @deprecated This parameter is unverified.
   */
  setCurrentSoundPackageNo(value: number): Promise<void> {
    return this.send("CurrentSoundPackageNo", value);
  }

  /** play the drag sound/effect. value 1 start the effect, value 0 stop it */
  setDrag(value: boolean): Promise<void> {
    return this.send("Drag", value);
  }

  /**
   * Enable fast color-changing behavior (manufacturer describes fast color changing as a supported feature).
   * @deprecated This parameter is unverified.
   */
  setFastColorChanging(value: boolean): Promise<void> {
    return this.send("FastColorChanging", value);
  }

  /**
   * Identifier for the active custom function/profile file. The function screen updates it after a function upload (app-observed).
   * @deprecated This parameter is unverified.
   */
  setFileID(value: unknown[]): Promise<void> {
    return this.send("FileID", value);
  }

  /**
   * Display name of the current sound font/package; if empty, the model falls back to the current package number plus one (app-observed).
   * @deprecated This parameter is unverified.
   */
  setFontname(value: string): Promise<void> {
    return this.send("fontname", value);
  }

  /** play the Force sound/effect. value 1 (0 do nothing) */
  setForce(value: boolean): Promise<void> {
    return this.send("Force", value);
  }

  /**
   * Enable the board's Ghost blade/operating mode; visual behavior is firmware-specific.
   * @deprecated This parameter is unverified.
   */
  setGhostMode(value: boolean): Promise<void> {
    return this.send("GhostMode", value);
  }

  /**
   * Hardware/blade type. The settings screen displays `Pixel` or `RGB` and uses the type to adjust available settings (app-observed).
   * @deprecated This parameter is unverified.
   */
  setHardwareType(value: string): Promise<void> {
    return this.send("HardwareType", value);
  }

  /**
   * Hardware revision/version shown in the device settings screen (app-observed).
   * @deprecated This parameter is unverified.
   */
  setHardwareVersion(value: string): Promise<void> {
    return this.send("HardwareVersion", value);
  }

  /**
   * Idle duration before automatic sleep, likely distinct from the general `SleepTime`; units and exact behavior are undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setIdleSleepTime(value: number): Promise<void> {
    return this.send("IdleSleepTime", value);
  }

  /**
   * Enable a lightning-themed effect/mode (inferred).
   * @deprecated This parameter is unverified.
   */
  setLightningMode(value: boolean): Promise<void> {
    return this.send("LightningMode", value);
  }

  /** play the lockup sound/effect. value 1 start the effect, value 0 stop it */
  setLockup(value: boolean): Promise<void> {
    return this.send("Lockup", value);
  }

  /**
   * Main-blade enable/status flag (inferred; exact use is not visible in the dump).
   * @deprecated This parameter is unverified.
   */
  setMainBlade(value: boolean): Promise<void> {
    return this.send("MainBlade", value);
  }

  /**
   * Configured length of the main blade; blade-length adjustment is listed as an app function.
   * @deprecated This parameter is unverified.
   */
  setMainBladeLength(value: number): Promise<void> {
    return this.send("MainBladeLength", value);
  }

  /**
   * Matrix-related feature/mode flag; its exact meaning and supported hardware are not identified in the dump.
   * @deprecated This parameter is unverified.
   */
  setMatrix(value: boolean): Promise<void> {
    return this.send("Matrix", value);
  }

  /**
   * Master enable/disable for motion controls; the manufacturer confirms motion control is configurable.
   * @deprecated This parameter is unverified.
   */
  setMotionControl(value: boolean): Promise<void> {
    return this.send("MotionControl", value);
  }

  /**
   * Numeric motor-speed setting; the source does not identify the motor behavior or scale.
   * @deprecated This parameter is unverified.
   */
  setMotorSpeed(value: number): Promise<void> {
    return this.send("MotorSpeed", value);
  }

  /**
   * Timing value associated with an “off” action/effect; units and precise meaning are undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setOffTime(value: number): Promise<void> {
    return this.send("OffTime", value);
  }

  /**
   * Timing value associated with an “on” action/effect; units and precise meaning are undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setOnTime(value: number): Promise<void> {
    return this.send("OnTime", value);
  }

  /**
   * Numeric power-related setting; its precise meaning and scale are not established by the source.
   * @deprecated This parameter is unverified.
   */
  setPower(value: number): Promise<void> {
    return this.send("Power", value);
  }

  /** Switch on or off the blade. values 0 or 1 */
  setPowerOn(value: boolean): Promise<void> {
    return this.send("PowerOn", value);
  }

  /**
   * Timing value associated with the pre-ignition/pre-on effect; units and exact timing point are undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setPreonTime(value: number): Promise<void> {
    return this.send("PreonTime", value);
  }

  /**
   * Enable a pull-then-push motion gesture (inferred; the specific saber action is not shown).
   * @deprecated This parameter is unverified.
   */
  setPullPushSwitchOn(value: boolean): Promise<void> {
    return this.send("PullPushSwitchOn", value);
  }

  /**
   * Sensitivity threshold for pull-related motion recognition (inferred).
   * @deprecated This parameter is unverified.
   */
  setPullSensitivity(value: number): Promise<void> {
    return this.send("PullSensitivity", value);
  }

  /**
   * Enable a push-then-pull motion gesture (inferred; the specific saber action is not shown).
   * @deprecated This parameter is unverified.
   */
  setPushPullSwitchOn(value: boolean): Promise<void> {
    return this.send("PushPullSwitchOn", value);
  }

  /**
   * Sensitivity threshold for push-related motion recognition (inferred).
   * @deprecated This parameter is unverified.
   */
  setPushSensitivity(value: number): Promise<void> {
    return this.send("PushSensitivity", value);
  }

  /**
   * Reset command. The app writes `true` after changing `SoftwareType`; the exact reset scope is firmware-specific. The manufacturer separately lists one-key factory reset as a feature.
   * @deprecated This parameter is unverified.
   */
  setReset(value: boolean): Promise<void> {
    return this.send("Reset", value);
  }

  /**
   * Likely command to persist the current configuration; usage is not shown in the available app source (inferred from the name).
   * @deprecated This parameter is unverified.
   */
  setSaveCfg(value: boolean): Promise<void> {
    return this.send("SaveCfg", value);
  }

  /**
   * Enable/disable a secondary or side blade (inferred; likely hardware-dependent).
   * @deprecated This parameter is unverified.
   */
  setSideBlade(value: boolean): Promise<void> {
    return this.send("SideBlade", value);
  }

  /**
   * Delay associated with the side blade, likely its ignition timing; units/behavior are undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setSideBladeDelay(value: number): Promise<void> {
    return this.send("SideBladeDelay", value);
  }

  /**
   * Configured length of the side blade (inferred).
   * @deprecated This parameter is unverified.
   */
  setSideBladeLength(value: number): Promise<void> {
    return this.send("SideBladeLength", value);
  }

  /**
   * Time value related to sleep behavior; the trigger and units are not clear from the dump (inferred).
   * @deprecated This parameter is unverified.
   */
  setSleepTime(value: number): Promise<void> {
    return this.send("SleepTime", value);
  }

  /**
   * Enable smoother color transitions (inferred from the name; exact mode behavior is undocumented).
   * @deprecated This parameter is unverified.
   */
  setSmoothColorChanging(value: boolean): Promise<void> {
    return this.send("SmoothColorChanging", value);
  }

  /**
   * Software/operating type selection. The app offers Pixel/RGB choices, writes this value, then sends `Reset` (app-observed).
   * @deprecated This parameter is unverified.
   */
  setSoftwareType(value: string): Promise<void> {
    return this.send("SoftwareType", value);
  }

  /**
   * Installed saber software/firmware version shown in the device settings screen (app-observed).
   * @deprecated This parameter is unverified.
   */
  setSoftwareVersion(value: string): Promise<void> {
    return this.send("SoftwareVersion", value);
  }

  /**
   * Sensitivity threshold for swing recognition (inferred).
   * @deprecated This parameter is unverified.
   */
  setSwingSensitivity(value: number): Promise<void> {
    return this.send("SwingSensitivity", value);
  }

  /**
   * Sensitivity/threshold for swing-related sound response; exact scale is undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setSwingSoundSensitivity(value: number): Promise<void> {
    return this.send("SwingSoundSensitivity", value);
  }

  /**
   * Additional model field associated by name with swing-sound sensitivity; it is not in `Type` and no usage clarifies whether this is a limit, count, or range.
   * @deprecated This parameter is unverified.
   */
  setSwingSoundSensitivityTotalCount(value: number): Promise<void> {
    return this.send("SwingSoundSensitivityTotalCount", value);
  }

  /**
   * Enable swing-motion activation, likely swing-to-ignite (inferred).
   * @deprecated This parameter is unverified.
   */
  setSwingSwitchOn(value: boolean): Promise<void> {
    return this.send("SwingSwitchOn", value);
  }

  /**
   * Enable a torch/flashlight mode (inferred).
   * @deprecated This parameter is unverified.
   */
  setTorchMode(value: boolean): Promise<void> {
    return this.send("TorchMode", value);
  }

  /**
   * Number of available blaster variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalBlaster(value: number): Promise<void> {
    return this.send("TotalBlaster", value);
  }

  /**
   * Number of available clash/impact variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalClash(value: number): Promise<void> {
    return this.send("TotalClash", value);
  }

  /**
   * Number of available drag variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalDrag(value: number): Promise<void> {
    return this.send("TotalDrag", value);
  }

  /**
   * Number of available Force variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalForce(value: number): Promise<void> {
    return this.send("TotalForce", value);
  }

  /**
   * Number of available light/blade effect presets (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalLightEffect(value: number): Promise<void> {
    return this.send("TotalLightEffect", value);
  }

  /**
   * Number of available lockup variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalLockup(value: number): Promise<void> {
    return this.send("TotalLockup", value);
  }

  /**
   * Number of available operating modes (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalMode(value: number): Promise<void> {
    return this.send("TotalMode", value);
  }

  /**
   * Number of available post-shutdown variants (inferred).
   * @deprecated This parameter is unverified.
   */
  setTotalPostOff(value: number): Promise<void> {
    return this.send("TotalPostOff", value);
  }

  /**
   * Number of available sound packages/fonts (inferred from the paired current/total fields).
   * @deprecated This parameter is unverified.
   */
  setTotalSoundPackage(value: number): Promise<void> {
    return this.send("TotalSoundPackage", value);
  }

  /**
   * Enable twisting to turn the saber off (inferred).
   * @deprecated This parameter is unverified.
   */
  setTwistOffSwitchOn(value: boolean): Promise<void> {
    return this.send("TwistOffSwitchOn", value);
  }

  /**
   * Enable twisting to turn the saber on (inferred; consistent with the manufacturer's listed motion-ignition features).
   * @deprecated This parameter is unverified.
   */
  setTwistOnSwitchOn(value: boolean): Promise<void> {
    return this.send("TwistOnSwitchOn", value);
  }

  /**
   * Sensitivity threshold for twist recognition (inferred).
   * @deprecated This parameter is unverified.
   */
  setTwistSensitivity(value: number): Promise<void> {
    return this.send("TwistSensitivity", value);
  }

  /**
   * Enable a velocity-responsive mode; the exact effect on sound or blade behavior is undocumented (inferred).
   * @deprecated This parameter is unverified.
   */
  setVelocityMode(value: boolean): Promise<void> {
    return this.send("VelocityMode", value);
  }

  /** Saber audio volume. integer range 0-100 */
  setVolume(value: number): Promise<void> {
    return this.send("Volume", value);
  }

  private send(parameter: string, value: string | number | boolean | unknown[]): Promise<void> {
    const serializedValue = typeof value === "string" ? value : JSON.stringify(value);
    if (serializedValue === undefined) {
      throw new TypeError("Parameter value cannot be serialized as JSON.");
    }
    return this.device.sendParameter(parameter, serializedValue);
  }
}