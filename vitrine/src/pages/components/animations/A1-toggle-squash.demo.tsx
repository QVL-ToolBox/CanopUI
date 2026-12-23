import { useState } from "react";
import { Toggle, type CanopToggleProps } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: { medium: "Taille medium", small: "Taille small" },
  en: { medium: "Medium size", small: "Small size" },
};

function DemoToggle({ size, label }: Pick<CanopToggleProps, "size" | "label">) {
  const [checked, setChecked] = useState(false);
  return <Toggle checked={checked} onChange={setChecked} size={size} label={label} />;
}

function ToggleSquashDemo() {
  const t = labels[useDocLocale()];
  return (
    <>
      <DemoToggle size="medium" label={t.medium} />
      <DemoToggle size="small" label={t.small} />
    </>
  );
}

export const demo: AnimationDemo = {
  number: 1,
  title: { fr: "Interrupteur élastique", en: "Squashy switch" },
  ticket: 425,
  gesture: {
    fr: "Maintenez l'appui sur un interrupteur, puis relâchez pour le basculer.",
    en: "Press and hold a switch, then release to flip it.",
  },
  Component: ToggleSquashDemo,
};
