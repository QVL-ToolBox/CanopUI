import Box from "@mui/material/Box";
import { useState } from "react";
import { MultiSelect } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

const labels = {
  fr: { label: "Ingrédients", placeholder: "Ajouter un ingrédient" },
  en: { label: "Ingredients", placeholder: "Add an ingredient" },
};

const ingredients = {
  fr: ["Tomates", "Basilic", "Mozzarella", "Huile d'olive", "Ail", "Origan", "Olives noires"],
  en: ["Tomatoes", "Basil", "Mozzarella", "Olive oil", "Garlic", "Oregano", "Black olives"],
};

const INITIAL_SELECTION = ["0", "1", "2", "3"];

function MultiSelectChipsDemo() {
  const locale = useDocLocale();
  const [value, setValue] = useState(INITIAL_SELECTION);
  const options = ingredients[locale].map((label, index) => ({ value: String(index), label }));

  return (
    <Box sx={{ width: "20rem" }}>
      <MultiSelect
        options={options}
        value={value}
        onChange={setValue}
        label={labels[locale].label}
        placeholder={labels[locale].placeholder}
      />
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 19,
  title: { fr: "Choix qui se resserrent", en: "Choices closing ranks" },
  ticket: 490,
  gesture: {
    fr: "Retirez une étiquette du milieu avec sa croix, puis ajoutez-en jusqu'à changer de ligne.",
    en: "Remove a chip from the middle with its cross, then add some until they wrap.",
  },
  Component: MultiSelectChipsDemo,
};
