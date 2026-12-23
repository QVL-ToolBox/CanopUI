import { useState } from "react";
import { SegmentedControl } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

type Period = "day" | "week" | "month" | "year";
type Side = "left" | "right";

const labels = {
  fr: {
    period: "Période",
    day: "Jour",
    week: "Semaine",
    month: "Mois en cours",
    year: "Année",
    side: "Côté",
    left: "Gauche",
    right: "Droite",
  },
  en: {
    period: "Period",
    day: "Day",
    week: "Week",
    month: "Current month",
    year: "Year",
    side: "Side",
    left: "Left",
    right: "Right",
  },
};

function SegmentedGlideDemo() {
  const t = labels[useDocLocale()];
  const [period, setPeriod] = useState<Period>("day");
  const [side, setSide] = useState<Side>("left");

  return (
    <>
      <SegmentedControl<Period>
        ariaLabel={t.period}
        value={period}
        onChange={setPeriod}
        options={[
          { value: "day", label: t.day },
          { value: "week", label: t.week },
          { value: "month", label: t.month },
          { value: "year", label: t.year },
        ]}
      />
      <SegmentedControl<Side>
        ariaLabel={t.side}
        size="small"
        value={side}
        onChange={setSide}
        options={[
          { value: "left", label: t.left },
          { value: "right", label: t.right },
        ]}
      />
    </>
  );
}

export const demo: AnimationDemo = {
  number: 2,
  title: { fr: "Pastille élastique", en: "Stretchy pill" },
  ticket: 426,
  gesture: {
    fr: "Passez d'un segment à l'autre, puis changez d'avis avant que la pastille n'arrive.",
    en: "Move from one segment to another, then change your mind before the pill lands.",
  },
  Component: SegmentedGlideDemo,
};
