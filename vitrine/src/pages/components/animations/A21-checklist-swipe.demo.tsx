import Box from "@mui/material/Box";
import { useState } from "react";
import { CheckListItem, Presence, PresenceItem } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Article {
  id: string;
  label: { fr: string; en: string };
  done: boolean;
}

const ARTICLES: Article[] = [
  { id: "butter", label: { fr: "Beurre doux", en: "Unsalted butter" }, done: false },
  { id: "bread", label: { fr: "Pain de campagne", en: "Country bread" }, done: false },
  { id: "apples", label: { fr: "Pommes", en: "Apples" }, done: true },
  { id: "coffee", label: { fr: "Café en grains", en: "Coffee beans" }, done: false },
];

function ChecklistSwipeDemo() {
  const locale = useDocLocale();
  const [articles, setArticles] = useState(ARTICLES);

  const complete = (id: string, done: boolean) =>
    setArticles((current) =>
      current.map((article) => (article.id === id ? { ...article, done } : article)),
    );
  const remove = (id: string) =>
    setArticles((current) => current.filter((article) => article.id !== id));

  return (
    <Box sx={{ width: "24rem" }}>
      <Presence>
        {articles.map(({ id, label, done }) => (
          <PresenceItem key={id} layout>
            <CheckListItem
              label={label[locale]}
              checked={done}
              onCheckedChange={(checked) => complete(id, checked)}
              onDelete={() => remove(id)}
              swipeable
            />
          </PresenceItem>
        ))}
      </Presence>
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 21,
  title: { fr: "Balayer pour terminer ou supprimer", en: "Swipe to complete or delete" },
  ticket: 492,
  gesture: {
    fr: "Glissez une ligne vers la droite pour la terminer, vers la gauche pour la supprimer, ou relâchez avant le seuil pour annuler.",
    en: "Drag a row right to complete it, left to delete it, or release before the threshold to cancel.",
  },
  Component: ChecklistSwipeDemo,
};
