import type { CanopPressableRole } from "../Pressable";

export type CanopChoiceState = "neutral" | "selected" | "correct" | "incorrect" | "missed";

export type CanopChoiceVerdict = Extract<CanopChoiceState, "correct" | "incorrect" | "missed">;

export interface UseChoiceParams {
  state: CanopChoiceState;
  multiple: boolean;
}

export interface UseChoiceResult {
  verdict: CanopChoiceVerdict | null;
  background: string | undefined;
  dimWhenDisabled: boolean;
  showsCheckMark: boolean;
  checked: boolean;
  ringSelected: boolean;
  role: CanopPressableRole | undefined;
  ariaChecked: boolean | undefined;
  ariaPressed: boolean | undefined;
}

function tintOf(paletteColor: string, percent: number): string {
  return `color-mix(in srgb, var(--canop-palette-${paletteColor}-main) ${percent}%, var(--canop-palette-background-paper))`;
}

const TINT_KEEPING_THEME_TEXT_CONTRAST: Record<Exclude<CanopChoiceState, "neutral">, string> = {
  selected: tintOf("primary", 8),
  correct: tintOf("success", 8),
  incorrect: tintOf("error", 8),
  missed: tintOf("success", 4),
};

const CHECKED_BY_PLAYER: ReadonlySet<CanopChoiceState> = new Set<CanopChoiceState>([
  "selected",
  "correct",
  "incorrect",
]);

function verdictOf(state: CanopChoiceState): CanopChoiceVerdict | null {
  switch (state) {
    case "correct":
    case "incorrect":
    case "missed":
      return state;
    case "neutral":
    case "selected":
      return null;
  }
}

export function useChoice({ state, multiple }: UseChoiceParams): UseChoiceResult {
  const verdict = verdictOf(state);
  const checked = CHECKED_BY_PLAYER.has(state);
  const isSelected = state === "selected";

  return {
    verdict,
    background: state === "neutral" ? undefined : TINT_KEEPING_THEME_TEXT_CONTRAST[state],
    dimWhenDisabled: verdict === null,
    showsCheckMark: multiple,
    checked,
    ringSelected: isSelected && !multiple,
    role: multiple ? "checkbox" : undefined,
    ariaChecked: multiple ? checked : undefined,
    ariaPressed: isSelected && !multiple ? true : undefined,
  };
}
