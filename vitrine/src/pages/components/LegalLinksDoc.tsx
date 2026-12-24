import Box from "@mui/material/Box";
import { LegalLinks, LEGAL_PATHS } from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";

const importCode = `import { LegalLinks, LEGAL_PATHS } from "@canop/ui";`;

const baseCode = `<LegalLinks authPortalUrl="https://auth.qvl-project.com" />`;

const colonneCode = `<LegalLinks
  authPortalUrl="https://auth.qvl-project.com"
  direction="column"
/>`;

const listeCode = `<LegalLinks
  links={[
    { href: LEGAL_PATHS.notice, label: "Mentions légales" },
    { href: LEGAL_PATHS.privacy, label: "Confidentialité" },
  ]}
  renderLink={(href, label) => (
    <Link component={RouterLink} to={href} size="small" color="secondary">
      {label}
    </Link>
  )}
/>`;

const PORTAIL = "https://auth.qvl-project.com";
const LARGEUR_ETROITE = "14rem";

const fr = {
  intro:
    "Le pied de page légal commun : CGU, mentions légales, confidentialité et cookies, servis par le portail d'authentification. Les chemins de ces pages sont exportés sous LEGAL_PATHS. À passer en footer de PageScaffold : il s'affiche en fin de page sur tablette et bureau. Sur mobile, il se réduit à un bouton « i » vers une page de choix, en fin de page et dans le menu des paramètres.",
  sections: {
    base: "Utilisation",
    direction: "En colonne",
    liste: "Liens choisis",
    api: "API",
  },
  demos: {
    base: {
      title: "Quatre liens",
      description:
        "Les libellés viennent du dictionnaire de la librairie et suivent la langue courante. Le conteneur est un nav nommé, pour qu'un lecteur d'écran l'annonce comme la navigation légale.",
    },
    etroit: {
      title: "Retour à la ligne",
      description: "Dans un espace étroit, les liens passent à la ligne et restent centrés.",
    },
    direction: {
      title: "direction column",
      description: "Un lien par ligne.",
    },
    liste: {
      title: "links et renderLink",
      description:
        "links remplace les quatre liens par ceux que vous donnez : pour une application sans compte, ou pour le portail qui héberge ces pages. renderLink rend chaque lien avec le composant de votre routeur, pour naviguer sans recharger la page.",
      notice: "Mentions légales",
      privacy: "Confidentialité",
    },
  },
  props: {
    authPortalUrl:
      "Origine du portail qui héberge les pages légales, par exemple https://auth.qvl-project.com. Obligatoire sans links.",
    links: "Liens à afficher à la place des quatre liens du portail. Exclut authPortalUrl.",
    cguPath: "Chemin des CGU sur ce portail. Avec authPortalUrl seulement.",
    direction: "Sens de la liste. En rangée, les liens passent à la ligne si besoin.",
    cguLabel:
      "Libellé du lien vers les CGU. Sans lui, le libellé traduit. Avec authPortalUrl seulement.",
    noticeLabel:
      "Libellé du lien vers les mentions légales. Sans lui, le libellé traduit. Avec authPortalUrl seulement.",
    infoHref:
      "Page où mène le bouton « i » sur mobile. Par défaut, la page de choix du portail, ou le lien s'il est seul et sans renderLink.",
    ariaLabel: "Nom accessible de la navigation légale.",
    renderLink: "Rend chaque lien à votre façon, par exemple avec le lien de votre routeur.",
  },
};

const en: typeof fr = {
  intro:
    "The shared legal footer: terms, legal notice, privacy and cookies, served by the authentication portal. The paths of these pages are exported as LEGAL_PATHS. Pass it as the PageScaffold footer: it shows at the end of the page on tablet and desktop. On mobile, it shrinks to an “i” button leading to a choice page, at the end of the page and in the settings menu.",
  sections: {
    base: "Usage",
    direction: "Stacked",
    liste: "Chosen links",
    api: "API",
  },
  demos: {
    base: {
      title: "Four links",
      description:
        "Labels come from the library dictionary and follow the current language. The container is a named nav, so a screen reader announces it as the legal navigation.",
    },
    etroit: {
      title: "Wrapping",
      description: "In a narrow space, the links wrap and stay centered.",
    },
    direction: {
      title: "direction column",
      description: "One link per line.",
    },
    liste: {
      title: "links and renderLink",
      description:
        "links replaces the four links with the ones you provide: for an application without accounts, or for the portal that hosts these pages. renderLink renders each link with your router's component, to navigate without reloading the page.",
      notice: "Legal notice",
      privacy: "Privacy",
    },
  },
  props: {
    authPortalUrl:
      "Origin of the portal hosting the legal pages, for instance https://auth.qvl-project.com. Required without links.",
    links: "Links to show instead of the portal's four links. Excludes authPortalUrl.",
    cguPath: "Path of the terms on that portal. With authPortalUrl only.",
    direction: "Direction of the list. In a row, links wrap when needed.",
    cguLabel: "Label of the terms link. Without it, the translated label. With authPortalUrl only.",
    noticeLabel:
      "Label of the legal notice link. Without it, the translated label. With authPortalUrl only.",
    infoHref:
      "Page the “i” button leads to on mobile. Defaults to the portal choice page, or the link when there is only one and no renderLink.",
    ariaLabel: "Accessible name of the legal navigation.",
    renderLink: "Renders each link your way, for instance with your router's link.",
  },
};

const texts = { fr, en };

export default function LegalLinksDoc() {
  const t = texts[useDocLocale()];

  const propRows: PropRow[] = [
    { name: "authPortalUrl", type: "string", description: t.props.authPortalUrl },
    { name: "links", type: "readonly CanopLegalLink[]", description: t.props.links },
    { name: "cguPath", type: "string", defaultValue: '"/cgu"', description: t.props.cguPath },
    {
      name: "direction",
      type: '"row" | "column"',
      defaultValue: '"row"',
      description: t.props.direction,
    },
    { name: "cguLabel", type: "string", description: t.props.cguLabel },
    { name: "noticeLabel", type: "string", description: t.props.noticeLabel },
    { name: "infoHref", type: "string", description: t.props.infoHref },
    { name: "ariaLabel", type: "string", description: t.props.ariaLabel },
    {
      name: "renderLink",
      type: "(href: string, label: string) => ReactNode",
      description: t.props.renderLink,
    },
  ];

  return (
    <DocPage title="LegalLinks" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.base}>
        <DemoCard title={t.demos.base.title} description={t.demos.base.description} code={baseCode}>
          <LegalLinks authPortalUrl={PORTAIL} />
        </DemoCard>
        <DemoCard
          title={t.demos.etroit.title}
          description={t.demos.etroit.description}
          code={baseCode}
        >
          <Box sx={{ maxWidth: LARGEUR_ETROITE }}>
            <LegalLinks authPortalUrl={PORTAIL} />
          </Box>
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.direction}>
        <DemoCard
          title={t.demos.direction.title}
          description={t.demos.direction.description}
          code={colonneCode}
        >
          <LegalLinks authPortalUrl={PORTAIL} direction="column" />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.liste}>
        <DemoCard
          title={t.demos.liste.title}
          description={t.demos.liste.description}
          code={listeCode}
        >
          <LegalLinks
            links={[
              { href: `${PORTAIL}${LEGAL_PATHS.notice}`, label: t.demos.liste.notice },
              { href: `${PORTAIL}${LEGAL_PATHS.privacy}`, label: t.demos.liste.privacy },
            ]}
          />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.api}>
        <PropsTable rows={propRows} />
      </DocSection>
    </DocPage>
  );
}
