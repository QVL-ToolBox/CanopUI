import type { DocLocale } from "../i18n/useDocLocale";
import type { LegalBlockKey } from "./legalIdentity";

export interface LegalFact {
  label: string;
  text: string;
}

export interface LegalTexts {
  title: string;
  intro: string;
  contactReady: (email: string) => string;
  contactPending: string;
  notice: {
    title: string;
    ready: string;
    pending: string;
    labels: Record<LegalBlockKey, string>;
  };
  privacy: {
    title: string;
    intro: string;
    facts: (contact: string) => readonly LegalFact[];
  };
  storage: {
    title: string;
    intro: string;
    facts: readonly LegalFact[];
  };
}

const fr: LegalTexts = {
  title: "Infos légales",
  intro: "Qui publie cette vitrine, et ce que deviennent tes données.",
  contactReady: (email) => `Écris à ${email}.`,
  contactPending: "L'adresse où écrire sera publiée sur cette page.",
  notice: {
    title: "Mentions légales",
    ready: "Voici qui publie la vitrine CanopUI et qui l'héberge.",
    pending:
      "Les informations sur l'éditeur, le contact et l'hébergeur de la vitrine CanopUI seront publiées ici.",
    labels: {
      editor: "Éditeur",
      contact: "Contact",
      publicationDirector: "Responsable de la publication",
      host: "Hébergeur",
    },
  },
  privacy: {
    title: "Données et confidentialité",
    intro:
      "La vitrine n'a pas de compte. La seule information personnelle qu'elle te demande est ton email, si tu veux recevoir les annonces de CanopUI.",
    facts: (contact) => [
      {
        label: "Buttondown, pour les annonces par email",
        text: "Quand tu cliques sur « S'inscrire », après avoir coché la case d'accord, ton navigateur envoie ton email à Buttondown dans un nouvel onglet. Avant ce clic, rien ne lui est envoyé. Buttondown reçoit aussi ton adresse IP, c'est-à-dire le numéro de ta connexion à internet, et les informations techniques de ton navigateur. Ce service gère ton email pour le compte de CanopUI, uniquement pour les annonces (bêta, nouvelles versions).",
      },
      {
        label: "Un service hébergé aux États-Unis",
        text: "Les données confiées à Buttondown sont donc traitées hors de l'Union européenne. Sa politique de confidentialité est sur buttondown.com/legal/privacy.",
      },
      {
        label: "Se désinscrire",
        text: "Tu peux arrêter de recevoir les annonces en un clic.",
      },
      {
        label: "OpenFreeMap, pour les cartes",
        text: "Quand tu ouvres la page Map, ton navigateur charge les cartes depuis tiles.openfreemap.org. OpenFreeMap reçoit ton adresse IP, la zone de carte regardée et les informations techniques de ton navigateur.",
      },
      {
        label: "La démonstration d'envoi de fichier",
        text: "Sur la page Upload, l'envoi est une démonstration : le fichier que tu choisis reste dans ton navigateur.",
      },
      {
        label: "Ton adresse IP",
        text: "Notre serveur ne l'enregistre pas. Cloudflare, une société américaine, fait passer le trafic entre ton appareil et notre serveur. Elle voit donc ton adresse IP, et des données peuvent être traitées hors de l'Union européenne.",
      },
      {
        label: "Tes droits",
        text: `Si tu t'es inscrit aux annonces, tu peux demander à voir, à corriger ou à supprimer ton email. ${contact}`,
      },
      {
        label: "Réclamation",
        text: "Si tu penses que tes droits ne sont pas respectés, tu peux saisir la CNIL, l'autorité française de protection des données, sur cnil.fr.",
      },
    ],
  },
  storage: {
    title: "Cookies et stockage local",
    intro:
      "La vitrine ne pose aucun cookie. Elle écrit dans le stockage local de ton navigateur seulement si tu changes un réglage ou utilises certaines démonstrations. Rien ne sert à la publicité ni à la mesure d'audience, c'est pourquoi aucun bandeau ne s'affiche.",
    facts: [
      {
        label: "Le thème (canopui-vitrine-theme)",
        text: "Clair ou sombre. Il reste jusqu'à ce que tu l'effaces.",
      },
      {
        label: "La langue (canop-locale)",
        text: "Français ou anglais. Elle reste jusqu'à ce que tu l'effaces.",
      },
      {
        label: "La page Sound (canop-sound)",
        text: "Le son activé ou coupé, et son volume. Le réglage reste jusqu'à ce que tu l'effaces.",
      },
      {
        label: "La page Local store (canopui-demo:progression et canopui-demo:volume)",
        text: "Les compteurs et le volume que tu changes dans les démonstrations. Ils restent jusqu'à ce que tu les effaces.",
      },
      {
        label: "Tout effacer",
        text: "Supprime les données de ce site dans les réglages de ton navigateur. Ton inscription aux annonces n'est pas concernée.",
      },
    ],
  },
};

const en: LegalTexts = {
  title: "Legal information",
  intro: "Who publishes this showcase, and what happens to your data.",
  contactReady: (email) => `Write to ${email}.`,
  contactPending: "The address to write to will be published on this page.",
  notice: {
    title: "Legal notice",
    ready: "This is who publishes the CanopUI showcase and who hosts it.",
    pending:
      "Details of the publisher, the contact and the hosting provider of the CanopUI showcase will be published here.",
    labels: {
      editor: "Publisher",
      contact: "Contact",
      publicationDirector: "Person responsible for publication",
      host: "Hosting provider",
    },
  },
  privacy: {
    title: "Data and privacy",
    intro:
      "The showcase has no accounts. The only personal information it asks for is your email, if you want to receive CanopUI announcements.",
    facts: (contact) => [
      {
        label: "Buttondown, for email announcements",
        text: "When you click “Sign up”, after ticking the consent box, your browser sends your email to Buttondown in a new tab. Before that click, nothing is sent to it. Buttondown also receives your IP address, that is, the number of your internet connection, and technical information about your browser. This service handles your email on behalf of CanopUI, only for the announcements (beta, new releases).",
      },
      {
        label: "A service hosted in the United States",
        text: "Data entrusted to Buttondown is therefore processed outside the European Union. Its privacy policy is at buttondown.com/legal/privacy.",
      },
      {
        label: "Unsubscribing",
        text: "You can stop receiving the announcements in one click.",
      },
      {
        label: "OpenFreeMap, for maps",
        text: "When you open the Map page, your browser loads the maps from tiles.openfreemap.org. OpenFreeMap receives your IP address, the map area being viewed and technical information about your browser.",
      },
      {
        label: "The file upload demo",
        text: "On the Upload page, sending is a demo: the file you choose stays in your browser.",
      },
      {
        label: "Your IP address",
        text: "Our server does not store it. Cloudflare, a US company, carries the traffic between your device and our server. It therefore sees your IP address, and data may be processed outside the European Union.",
      },
      {
        label: "Your rights",
        text: `If you signed up for the announcements, you can ask to see, correct or delete your email. ${contact}`,
      },
      {
        label: "Complaints",
        text: "If you believe your rights are not respected, you can contact the CNIL, the French data protection authority, at cnil.fr.",
      },
    ],
  },
  storage: {
    title: "Cookies and local storage",
    intro:
      "The showcase does not set any cookies. It writes to your browser's local storage only if you change a setting or use certain demos. Nothing is used for advertising or audience measurement, which is why no banner is shown.",
    facts: [
      {
        label: "The theme (canopui-vitrine-theme)",
        text: "Light or dark. It stays until you erase it.",
      },
      {
        label: "The language (canop-locale)",
        text: "French or English. It stays until you erase it.",
      },
      {
        label: "The Sound page (canop-sound)",
        text: "Sound on or off, and its volume. The setting stays until you erase it.",
      },
      {
        label: "The Local store page (canopui-demo:progression and canopui-demo:volume)",
        text: "The counters and the volume you change in the demos. They stay until you erase them.",
      },
      {
        label: "Erasing everything",
        text: "Delete this site's data in your browser settings. Your sign-up for the announcements is not affected.",
      },
    ],
  },
};

export const legalTexts: Record<DocLocale, LegalTexts> = { fr, en };
