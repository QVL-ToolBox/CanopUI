import type { DocLocale } from "../../../i18n/useDocLocale";

export interface AnimationsPageTexts {
  title: string;
  intro: string;
  settings: string;
  switchToDark: string;
  switchToLight: string;
  reducedOn: string;
  reducedOff: string;
  reducedBySystem: string;
  summary: string;
  ready: (count: number, total: number) => string;
  replay: string;
}

const fr: AnimationsPageTexts = {
  title: "Animations",
  intro:
    "Toutes les animations de CanopUI 3.0 sur une seule page : faites le geste indiqué, rejouez, puis comparez en clair, en sombre et en mouvement réduit.",
  settings: "Réglages de la page",
  switchToDark: "Passer en sombre",
  switchToLight: "Passer en clair",
  reducedOn: "Mouvement réduit : activé",
  reducedOff: "Mouvement réduit : désactivé",
  reducedBySystem: "Mouvement réduit : imposé par le système",
  summary: "Sommaire",
  ready: (count, total) => `${count} sur ${total} prêtes`,
  replay: "Rejouer",
};

const en: AnimationsPageTexts = {
  title: "Animations",
  intro:
    "Every CanopUI 3.0 animation on a single page: make the suggested gesture, replay, then compare in light, dark and reduced motion.",
  settings: "Page settings",
  switchToDark: "Switch to dark",
  switchToLight: "Switch to light",
  reducedOn: "Reduced motion: on",
  reducedOff: "Reduced motion: off",
  reducedBySystem: "Reduced motion: set by the system",
  summary: "Summary",
  ready: (count, total) => `${count} of ${total} ready`,
  replay: "Replay",
};

export const animationsPageTexts: Record<DocLocale, AnimationsPageTexts> = { fr, en };
