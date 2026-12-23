import { useState } from "react";
import { CheckListItem, Checkbox, Choice, Stack } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: { all: "Tout sélectionner", items: ["Pommes", "Pain"], list: "Beurre doux", choice: "Brest" },
  en: { all: "Select all", items: ["Apples", "Bread"], list: "Unsalted butter", choice: "Brest" },
};

const NONE_PICKED = [false, false];

function CheckboxStrokeDemo() {
  const t = labels[useDocLocale()];
  const [picked, setPicked] = useState(NONE_PICKED);
  const [done, setDone] = useState(false);
  const [chosen, setChosen] = useState(false);
  const count = picked.filter(Boolean).length;

  return (
    <>
      <Stack gap="xs">
        <Checkbox
          checked={count === picked.length}
          indeterminate={count > 0 && count < picked.length}
          onChange={(checked) => setPicked(picked.map(() => checked))}
          label={t.all}
        />
        {t.items.map((label, index) => (
          <Checkbox
            key={label}
            checked={picked[index] ?? false}
            onChange={(checked) =>
              setPicked(picked.map((value, position) => (position === index ? checked : value)))
            }
            label={label}
          />
        ))}
      </Stack>
      <Stack gap="sm">
        <CheckListItem
          label={t.list}
          checked={done}
          onCheckedChange={setDone}
          checkboxSize="large"
        />
        <Choice
          multiple
          state={chosen ? "selected" : "neutral"}
          onClick={() => setChosen((current) => !current)}
        >
          {t.choice}
        </Choice>
      </Stack>
    </>
  );
}

export const demo: AnimationDemo = {
  number: 8,
  title: { fr: "Coche dessinée au trait", en: "Hand-drawn check" },
  ticket: 479,
  gesture: {
    fr: "Cochez puis décochez les cases ; n'en cochez qu'une sur deux pour voir l'état partiel.",
    en: "Tick then untick the boxes; tick only one of the two to see the partial state.",
  },
  Component: CheckboxStrokeDemo,
};
