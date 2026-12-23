import { useState } from "react";
import { Button, Rating, Stack } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const SCORES = [1, 2.4, 4.3, 5];

const labels = { fr: "Ambiance", en: "Atmosphere" };

function RatingCascadeDemo() {
  const locale = useDocLocale();
  const [value, setValue] = useState(4.3);

  return (
    <Stack gap="md" alignItems="center">
      <Rating value={value} size="lg" showValue label={labels[locale]} animateOnMount />
      <Stack direction="row" gap="sm" wrap justifyContent="center">
        {SCORES.map((score) => (
          <Button key={score} variant="tonal" size="small" onClick={() => setValue(score)}>
            {score.toFixed(1)}
          </Button>
        ))}
      </Stack>
    </Stack>
  );
}

export const demo: AnimationDemo = {
  number: 16,
  title: { fr: "Étoiles en cascade", en: "Cascading stars" },
  ticket: 487,
  gesture: {
    fr: "Passez de 1.0 à 5.0, puis redescendez : les étoiles se remplissent et se vident une à une.",
    en: "Go from 1.0 to 5.0, then back down: the stars fill and drain one by one.",
  },
  Component: RatingCascadeDemo,
};
