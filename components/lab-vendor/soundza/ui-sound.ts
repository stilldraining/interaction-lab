import { playSound, type SoundzaAsset } from "@/components/lab-vendor/soundza/soundza";
import { uiClick } from "@/components/lab-vendor/soundza/sounds/ui-click";
import { tick1 } from "@/components/lab-vendor/soundza/sounds/tick-1";
import { lightSwitchClick } from "@/components/lab-vendor/soundza/sounds/light-switch-click";
import { lightSwitchClickOff } from "@/components/lab-vendor/soundza/sounds/light-switch-click-off";
import { menuSelectionClick } from "@/components/lab-vendor/soundza/sounds/menu-selection-click";
import { shortUiClick } from "@/components/lab-vendor/soundza/sounds/short-ui-click";
import { punchSwish } from "@/components/lab-vendor/soundza/sounds/punch-swish";
import { glassDing } from "@/components/lab-vendor/soundza/sounds/glass-ding";
import { affirmativeDecisionChime } from "@/components/lab-vendor/soundza/sounds/affirmative-decision-chime";
import { cleanDigitalError } from "@/components/lab-vendor/soundza/sounds/clean-digital-error";
import { paperRip } from "@/components/lab-vendor/soundza/sounds/paper-rip";
import { mechanicalKeyboardKeystroke } from "@/components/lab-vendor/soundza/sounds/mechanical-keyboard-keystroke";

export type UiSoundMoment = "click" | "hover" | "toggleOn" | "toggleOff" | "open" | "close" | "send" | "notify" | "success" | "error" | "delete" | "type";

export const uiSounds: Record<UiSoundMoment, SoundzaAsset | undefined> = {
  click: uiClick, // A button is pressed
  hover: tick1, // The pointer moves over something clickable
  toggleOn: lightSwitchClick, // A switch is turned on
  toggleOff: lightSwitchClickOff, // A switch is turned off
  open: menuSelectionClick, // A menu or panel opens
  close: shortUiClick, // A menu or panel closes
  send: punchSwish, // A message goes out
  notify: glassDing, // Something new arrives
  success: affirmativeDecisionChime, // Something is saved, finished or paid for
  error: cleanDigitalError, // Something failed
  delete: paperRip, // An item is removed
  type: mechanicalKeyboardKeystroke, // The user types a key
};

/**
 * Plays the Crisp sound for a moment: uiSound("success"). Browsers block
 * sound until someone has clicked or typed, so a blocked play is ignored.
 */
export function uiSound(moment: UiSoundMoment, { volume = 0.6 }: { volume?: number } = {}) {
  const sound = uiSounds[moment];
  if (!sound) return;
  playSound(sound, { volume }).catch(() => {});
}
