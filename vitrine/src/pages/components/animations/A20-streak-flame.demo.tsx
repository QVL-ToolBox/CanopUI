import { useState } from "react";
import { Button, Stack, Streak } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: { add: "Bonne réponse", reset: "Remettre à zéro" },
  en: { add: "Right answer", reset: "Reset" },
};

const ANSWERS_PER_MULTIPLIER = 3;

function StreakFlameDemo() {
  const t = labels[useDocLocale()];
  const [value, setValue] = useState(1);

  return (
    <Stack gap="md" alignItems="center">
      <Streak value={value} multiplier={1 + Math.floor(value / ANSWERS_PER_MULTIPLIER)} />
      <Stack direction="row" gap="sm" wrap justifyContent="center">
        <Button variant="tonal" size="small" onClick={() => setValue((current) => current + 1)}>
          {t.add}
        </Button>
        <Button variant="text" size="small" onClick={() => setValue(0)}>
          {t.reset}
        </Button>
      </Stack>
    </Stack>
  );
}

export const demo: AnimationDemo = {
  number: 20,
  title: { fr: "Flamme qui s'embrase", en: "Flaring flame" },
  ticket: 491,
  gesture: {
    fr: "Cliquez sur « Bonne réponse » ; à partir de 3 la flamme passe à l'orange.",
    en: "Click “Right answer”; from 3 onwards the flame turns orange.",
  },
  Component: StreakFlameDemo,
};
