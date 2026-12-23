import { ThemeToggle } from "@canop/ui";
import type { AnimationDemo } from "./animationDemo";

export const demo: AnimationDemo = {
  number: 11,
  title: { fr: "Thème qui s'étend en cercle", en: "Theme spreading in a circle" },
  ticket: 482,
  gesture: {
    fr: "Basculez le thème dans un sens puis dans l'autre, et essayez plusieurs clics rapides.",
    en: "Switch the theme one way then the other, and try several quick clicks.",
  },
  Component: ThemeToggle,
};
