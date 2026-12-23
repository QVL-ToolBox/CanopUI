import { useState } from "react";
import { Badge, Button, Icon, Stack } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const INITIAL_COUNT = 8;
const NEAR_LIMIT = 98;
const BURST_STEPS = 5;
const BURST_INTERVAL_MS = 70;

const labels = {
  fr: { less: "Retirer 1", more: "Ajouter 1", burst: "Ajouter 5 d'affilée", limit: "Aller à 98" },
  en: { less: "Remove 1", more: "Add 1", burst: "Add 5 in a row", limit: "Go to 98" },
};

function BadgeRollDemo() {
  const t = labels[useDocLocale()];
  const [count, setCount] = useState(INITIAL_COUNT);
  const add = () => setCount((previous) => previous + 1);
  const remove = () => setCount((previous) => Math.max(previous - 1, 0));

  const burst = () => {
    for (let step = 0; step < BURST_STEPS; step += 1) {
      window.setTimeout(add, step * BURST_INTERVAL_MS);
    }
  };

  return (
    <Stack alignItems="center" gap="lg">
      <Stack direction="row" alignItems="center" gap="lg">
        <Badge count={count}>
          <Icon name="notification" size="lg" />
        </Badge>
        <Badge count={count} color="primary" />
      </Stack>
      <Stack direction="row" gap="sm" justifyContent="center" wrap>
        <Button variant="tonal" size="small" onClick={remove}>
          {t.less}
        </Button>
        <Button variant="tonal" size="small" onClick={add}>
          {t.more}
        </Button>
        <Button variant="tonal" size="small" onClick={burst}>
          {t.burst}
        </Button>
        <Button variant="tonal" size="small" onClick={() => setCount(NEAR_LIMIT)}>
          {t.limit}
        </Button>
      </Stack>
    </Stack>
  );
}

export const demo: AnimationDemo = {
  number: 13,
  title: { fr: "Compteur qui roule", en: "Rolling counter" },
  ticket: 484,
  gesture: {
    fr: "Ajoutez puis retirez 1, enchaînez les ajouts, et passez de 98 à « 99+ ».",
    en: "Add then remove 1, chain several additions, and go from 98 to “99+”.",
  },
  Component: BadgeRollDemo,
};
