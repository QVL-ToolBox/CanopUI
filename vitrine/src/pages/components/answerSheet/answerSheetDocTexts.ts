import type { QuizDemoLabels } from "./QuizDemo";
import type { VerdictsDemoLabels } from "./VerdictsDemo";

export interface AnswerSheetDocTexts {
  intro: string;
  sections: { usage: string; verdicts: string; api: string };
  quizTitle: string;
  quizDescription: string;
  quiz: QuizDemoLabels;
  verdictsTitle: string;
  verdictsDescription: string;
  verdicts: VerdictsDemoLabels;
  props: Record<
    | "open"
    | "verdict"
    | "explanation"
    | "source"
    | "title"
    | "continueLabel"
    | "onContinue"
    | "onClose"
    | "headingLevel"
    | "animated",
    string
  >;
}

const fr: AnswerSheetDocTexts = {
  intro:
    "Le panneau de correction qui monte après chaque réponse : verdict, explication, article source et bouton pour continuer. Il se pose en bas de la zone de question, sans couvrir tout l'écran, et reçoit le focus dès son ouverture.",
  sections: { usage: "Dans une question", verdicts: "Les trois verdicts", api: "API" },
  quizTitle: "Réponds, puis lis la correction",
  quizDescription:
    "Le panneau est le dernier enfant de la zone de question : collant en bas, il reste visible quand la question défile, et dans une colonne qui remplit l'écran il se cale contre le bas. À l'ouverture, le focus passe dans le panneau, qui annonce son verdict et son explication aux lecteurs d'écran ; Entrée continue, Tab mène au bouton. Le crédit de l'image n'apparaît qu'une fois la réponse donnée.",
  quiz: {
    prompt: "Que t'impose ce panneau ?",
    alt: "Panneau triangulaire pointe en bas, bordé de rouge : cédez le passage.",
    options: ["Céder le passage à l'intersection", "Marquer l'arrêt absolu", "Rouler au pas"],
    correctIndex: 0,
    explanation:
      "Ce triangle pointe en bas : tu cèdes le passage aux véhicules de l'autre route, sans t'arrêter si la voie est libre.",
    source: "Code de la route, art. R415-7",
  },
  verdictsTitle: "Juste, faux ou en partie juste",
  verdictsDescription:
    "La teinte de la carte suit le verdict : succès, erreur, ou avertissement pour une question à plusieurs réponses à moitié réussie. Le verdict n'est jamais porté par la seule couleur : une marque et un titre le disent. Avec onClose, une croix et la touche Échap ferment le panneau, et le focus revient où il était.",
  verdicts: {
    picker: "Verdict",
    verdicts: { correct: "Juste", partial: "En partie", incorrect: "Faux" },
    show: "Afficher la correction",
    explanation:
      "Deux bonnes réponses étaient attendues : tu en as trouvé une. Relis l'article pour la seconde.",
  },
  props: {
    open: "Affiche le panneau. Son entrée et sa sortie sont animées, coupées en mouvement réduit.",
    verdict: "correct, incorrect ou partial : choisit la teinte, la marque et le titre par défaut.",
    explanation: "Explication de la correction, lue par les lecteurs d'écran à l'ouverture.",
    source:
      "Article source : label affiché, href facultatif ouvert dans un nouvel onglet (http et https seulement).",
    title: "Remplace le titre traduit du verdict.",
    continueLabel: "Remplace le libellé traduit du bouton Continuer.",
    onContinue: "Appelé par le bouton, ou par Entrée quand le focus est sur le panneau.",
    onClose:
      "Affiche une croix et active Échap. Sans lui, le panneau ne se ferme qu'en continuant.",
    headingLevel: "Niveau de la balise du titre (1 à 4).",
    animated: "Coupe l'entrée, la sortie et le rebond de la marque.",
  },
};

const en: AnswerSheetDocTexts = {
  intro:
    "The correction panel that rises after each answer: verdict, explanation, source article and a button to continue. It sits at the bottom of the question area, without covering the whole screen, and takes focus as soon as it opens.",
  sections: { usage: "In a question", verdicts: "The three verdicts", api: "API" },
  quizTitle: "Answer, then read the correction",
  quizDescription:
    "The panel is the last child of the question area: sticky at the bottom, it stays visible while the question scrolls, and in a column that fills the screen it settles against the bottom. On open, focus moves into the panel, which announces its verdict and explanation to screen readers; Enter continues, Tab reaches the button. The image credit only shows once the answer is given.",
  quiz: {
    prompt: "What does this sign require?",
    alt: "Downward-pointing triangular sign with a red border: give way.",
    options: ["Give way at the junction", "Come to a full stop", "Drive at walking pace"],
    correctIndex: 0,
    explanation:
      "This triangle points down: you give way to vehicles on the other road, without stopping if it is clear.",
    source: "French Highway Code, art. R415-7",
  },
  verdictsTitle: "Right, wrong or partly right",
  verdictsDescription:
    "The card tint follows the verdict: success, error, or warning for a multiple-answer question half solved. The verdict is never carried by colour alone: a mark and a title spell it out. With onClose, a cross and the Escape key close the panel, and focus returns where it was.",
  verdicts: {
    picker: "Verdict",
    verdicts: { correct: "Right", partial: "Partly", incorrect: "Wrong" },
    show: "Show the correction",
    explanation:
      "Two right answers were expected: you found one. Read the article again for the second.",
  },
  props: {
    open: "Shows the panel. Its entrance and exit are animated, cut under reduced motion.",
    verdict: "correct, incorrect or partial: picks the tint, the mark and the default title.",
    explanation: "Explanation of the correction, read by screen readers on open.",
    source:
      "Source article: displayed label, optional href opened in a new tab (http and https only).",
    title: "Replaces the translated verdict title.",
    continueLabel: "Replaces the translated label of the Continue button.",
    onContinue: "Called by the button, or by Enter while focus is on the panel.",
    onClose: "Shows a cross and enables Escape. Without it, the panel only closes by continuing.",
    headingLevel: "Tag level of the title (1 to 4).",
    animated: "Cuts the entrance, the exit and the bounce of the mark.",
  },
};

export const answerSheetDocTexts = { fr, en };
