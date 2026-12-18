import type { CreditRevealDemoLabels } from "./CreditRevealDemo";
import type { MediaStatesDemoLabels } from "./MediaStatesDemo";

export interface MediaFigureDocTexts {
  intro: string;
  sections: { states: string; credit: string; api: string };
  statesTitle: string;
  statesDescription: string;
  states: MediaStatesDemoLabels;
  creditTitle: string;
  creditDescription: string;
  credit: CreditRevealDemoLabels;
  props: Record<
    | "src"
    | "alt"
    | "variant"
    | "aspectRatio"
    | "attribution"
    | "showAttribution"
    | "loading"
    | "referrerPolicy"
    | "animated",
    string
  >;
}

const fr: MediaFigureDocTexts = {
  intro:
    "Le cadre d'image d'une question : un panneau ou une photo de situation, dans un ratio fixe qui évite tout saut de mise en page, chargé à la demande, avec son crédit en légende. L'image est toujours rendue par une balise img : un SVG n'est jamais injecté dans la page, il ne peut donc exécuter aucun script.",
  sections: { states: "Illustration, photo, échec", credit: "Le crédit", api: "API" },
  statesTitle: "Le cadre réserve sa place",
  statesDescription:
    "Le cadre prend sa hauteur du ratio avant même que l'image arrive : la question ne saute pas au chargement. En attendant, un fond pulse, figé en mouvement réduit ; l'image apparaît ensuite en fondu. Une illustration est contenue avec une marge, une photo remplit le cadre. Si l'image ne vient pas, le cadre le dit, rappelle le texte alternatif et propose de réessayer.",
  states: {
    illustration: "illustration",
    photo: "photo",
    missing: "image introuvable",
    signAlt: "Panneau triangulaire pointe en bas, bordé de rouge : cédez le passage.",
    sceneAlt: "Route qui croise une autre route, avec un panneau cédez le passage à droite.",
    missingAlt: "Photo d'un rond-point vu depuis le poste de conduite.",
  },
  creditTitle: "Révèle le crédit après la réponse",
  creditDescription:
    "Le crédit est une vraie légende de la figure : auteur et licence, chacun en lien quand une adresse http ou https est fournie, toute autre adresse étant ignorée. showAttribution le garde caché le temps de la question, pour ne rien souffler, puis le fait glisser en place.",
  credit: {
    sceneAlt: "Route qui croise une autre route, avec un panneau cédez le passage à droite.",
    reveal: "Afficher le crédit",
    hide: "Masquer le crédit",
  },
  props: {
    src: "Adresse de l'image, rendue par une balise img, jamais en SVG injecté.",
    alt: "Texte alternatif, obligatoire. Rappelé à l'écran si l'image ne se charge pas.",
    variant:
      "photo remplit le cadre ; illustration contient l'image avec une marge, pour un panneau.",
    aspectRatio: "Ratio du cadre, sous la forme « largeur / hauteur ».",
    attribution:
      "Crédit : author et license, sourceUrl et licenseUrl facultatives (http et https seulement).",
    showAttribution: "Affiche le crédit. À false pendant la question, à true une fois répondu.",
    referrerPolicy: "Politique de référent envoyée au serveur de l'image ; no-referrer par défaut.",
    loading: "lazy charge l'image à l'approche de l'écran ; eager tout de suite.",
    animated: "Coupe l'entrée du crédit. Le fondu de l'image suit le mouvement réduit.",
  },
};

const en: MediaFigureDocTexts = {
  intro:
    "The image frame of a question: a sign or a situation photo, in a fixed ratio that prevents any layout shift, loaded on demand, with its credit as a caption. The image is always rendered by an img tag: an SVG is never injected into the page, so it cannot run any script.",
  sections: { states: "Illustration, photo, failure", credit: "The credit", api: "API" },
  statesTitle: "The frame keeps its place",
  statesDescription:
    "The frame takes its height from the ratio before the image arrives: the question does not jump on load. Meanwhile a background pulses, frozen under reduced motion; the image then fades in. An illustration is contained with a margin, a photo fills the frame. If the image does not come, the frame says so, recalls the alternative text and offers to try again.",
  states: {
    illustration: "illustration",
    photo: "photo",
    missing: "missing image",
    signAlt: "Downward-pointing triangular sign with a red border: give way.",
    sceneAlt: "Road crossing another road, with a give way sign on the right.",
    missingAlt: "Photo of a roundabout seen from the driver's seat.",
  },
  creditTitle: "Reveal the credit after the answer",
  creditDescription:
    "The credit is a real caption of the figure: author and licence, each linked when an http or https address is given, any other address being ignored. showAttribution keeps it hidden during the question, so as not to give anything away, then slides it into place.",
  credit: {
    sceneAlt: "Road crossing another road, with a give way sign on the right.",
    reveal: "Show the credit",
    hide: "Hide the credit",
  },
  props: {
    src: "Image address, rendered by an img tag, never as injected SVG.",
    alt: "Alternative text, required. Shown on screen if the image fails to load.",
    variant: "photo fills the frame; illustration contains the image with a margin, for a sign.",
    aspectRatio: "Frame ratio, written as “width / height”.",
    attribution:
      "Credit: author and license, optional sourceUrl and licenseUrl (http and https only).",
    showAttribution: "Shows the credit. false during the question, true once answered.",
    referrerPolicy: "Referrer policy sent to the image server; no-referrer by default.",
    loading: "lazy loads the image as it nears the screen; eager right away.",
    animated: "Cuts the credit entrance. The image fade follows reduced motion.",
  },
};

export const mediaFigureDocTexts = { fr, en };
