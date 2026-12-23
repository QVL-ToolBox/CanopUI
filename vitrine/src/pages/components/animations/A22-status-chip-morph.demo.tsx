import { useState } from "react";
import { Button, Stack, StatusChip, type CanopStatusChipProps } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

type Step = Pick<CanopStatusChipProps, "tone" | "icon"> & { label: { fr: string; en: string } };

const FIRST_STEP: Step = {
  tone: "neutral",
  icon: "clock",
  label: { fr: "En attente", en: "Pending" },
};

const STEPS: Step[] = [
  FIRST_STEP,
  { tone: "info", icon: "refresh", label: { fr: "Déploiement en cours", en: "Deploying now" } },
  { tone: "success", icon: "check", label: { fr: "En ligne", en: "Live" } },
  { tone: "error", icon: "cancel", label: { fr: "Échec du contrôle", en: "Health check failed" } },
];

const nextLabel = { fr: "État suivant", en: "Next state" };

function StatusChipMorphDemo() {
  const locale = useDocLocale();
  const [index, setIndex] = useState(0);
  const { tone, icon, label } = STEPS[index] ?? FIRST_STEP;

  return (
    <Stack gap="md" alignItems="center">
      <Stack direction="row" gap="sm" alignItems="center">
        <StatusChip tone={tone} icon={icon} label={label[locale]} size="medium" />
        <StatusChip tone={tone} icon={icon} label={label[locale]} />
        <StatusChip tone={tone} label={label[locale]} />
      </Stack>
      <Button
        variant="tonal"
        size="small"
        onClick={() => setIndex((current) => (current + 1) % STEPS.length)}
      >
        {nextLabel[locale]}
      </Button>
    </Stack>
  );
}

export const demo: AnimationDemo = {
  number: 22,
  title: { fr: "Pastille d'état qui se transforme", en: "Morphing status chip" },
  ticket: 493,
  gesture: {
    fr: "Cliquez sur « État suivant », plusieurs fois de suite pour vérifier que la pastille suit.",
    en: "Click “Next state”, then several times in a row to check that the chip keeps up.",
  },
  Component: StatusChipMorphDemo,
};
