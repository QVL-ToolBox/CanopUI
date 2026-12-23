import { describe, expect, it } from "vitest";
import { act, fireEvent } from "@testing-library/react";
import { SegmentedControl } from "../SegmentedControl";
import type { CanopSegmentedControlSize } from "../SegmentedControl";
import { texteDesStyles } from "../../../test/navbarToneKit";
import { poserDansLeTheme } from "../../../test/pressEffectKit";

type Mode = "light" | "dark";

const MODES: Mode[] = ["light", "dark"];
const TAILLES: CanopSegmentedControlSize[] = ["small", "medium"];
const CAS = MODES.flatMap((mode) => TAILLES.map((taille) => [taille, mode] as const));

function optionsRendues(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>("[role='radio']"));
}

function poser(taille: CanopSegmentedControlSize, mode: Mode, iconOnly: boolean) {
  const options = [
    { value: "grille", label: "Grille", icon: "apps" as const },
    { value: "liste", label: "Liste", icon: "menu" as const },
  ];
  return optionsRendues(
    poserDansLeTheme(
      <SegmentedControl
        iconOnly={iconOnly as true}
        ariaLabel="Vue"
        size={taille}
        options={options}
        value="grille"
        onChange={() => undefined}
      />,
      mode,
    ).container,
  );
}

async function appuyer(option: HTMLElement) {
  fireEvent.pointerDown(option);
  fireEvent.mouseDown(option);
  fireEvent.touchStart(option, { touches: [{ clientX: 0, clientY: 0 }] });
  act(() => option.focus());
  await act(async () => {});
}

function fondsDInteraction(option: HTMLElement): string[] {
  const classes = Array.from(option.classList).filter((classe) => classe.startsWith("css-"));
  return (texteDesStyles().match(/[^{}]*\{[^{}]*\}/g) ?? []).filter((regle) => {
    const [selecteur, corps] = regle.split("{");
    return (
      classes.some((classe) => selecteur.includes(`.${classe}`)) &&
      /:hover|:active|:focus|Mui-focusVisible/.test(selecteur) &&
      /(^|;)\s*background(-color|-image)?\s*:/.test(corps)
    );
  });
}

describe.each([false, true])("SegmentedControl - appui (#426), icônes seules %s", (iconOnly) => {
  it.each(CAS)(
    "given des options %s en theme %s, when chacune est pressee, then aucune onde ni fond n'apparait",
    async (taille, mode) => {
      const options = poser(taille, mode, iconOnly);
      expect(options).toHaveLength(2);

      for (const option of options) {
        await appuyer(option);

        expect(option.querySelector(".MuiTouchRipple-root, .MuiTouchRipple-ripple")).toBeNull();
        expect(fondsDInteraction(option)).toEqual([]);
      }
    },
  );
});
