import { Card, Link, PageContent, PageScaffold, type CanopNavbarItem } from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DemoScreen } from "../../kit/DemoScreen";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";
import { useHiddenSeasonalDecor } from "../../season/useHiddenSeasonalDecor";
import { PageScaffoldMobileHeaderDemo } from "./pageScaffold/PageScaffoldMobileHeaderDemo";

const importCode = `import { PageScaffold } from "@canop/ui";`;

const SCREEN_HEIGHT = "40rem";

const demoItems: CanopNavbarItem[] = [
  { label: "Tableau de bord", icon: "home", href: "/tableau-de-bord" },
  { label: "Documents", icon: "file", href: "/documents" },
  { label: "Paramètres", icon: "settings", href: "/parametres" },
];

const basicCode = `<PageScaffold
  navbarTitle="MonPortail"
  activeHref="/tableau-de-bord"
  items={[
    { label: "Tableau de bord", icon: "home", href: "/tableau-de-bord" },
    { label: "Documents", icon: "file", href: "/documents" },
    { label: "Paramètres", icon: "settings", href: "/parametres" },
  ]}
  userName="Aurélie Martin"
>
  <PageContent>
    <Card title="Bienvenue">Contenu principal de la page courante.</Card>
  </PageContent>
</PageScaffold>`;

const titleFooterCode = `<PageScaffold
  title="Espace client"
  activeHref="/documents"
  items={[
    { label: "Tableau de bord", icon: "home", href: "/tableau-de-bord" },
    { label: "Documents", icon: "file", href: "/documents" },
    { label: "Paramètres", icon: "settings", href: "/parametres" },
  ]}
  userName="Aurélie Martin"
  supportHref="/signaler-un-bug"
  footer={
    <>
      <Link href="/mentions-legales" size="small" color="muted">
        Mentions légales
      </Link>
      <Link href="/cgu" size="small" color="muted">
        Conditions d’utilisation
      </Link>
    </>
  }
>
  <PageContent>
    <Card>Consultez et déposez vos documents.</Card>
  </PageContent>
</PageScaffold>`;

const frostedHeaderCode = `<PageScaffold
  navbarTitle="MonPortail"
  title="Tableau de bord"
  headerVariant="frosted"
  activeHref="/tableau-de-bord"
  items={items}
>
  <PageContent>
    <Card variant="frosted">Le fond de page reste visible, flouté, sous l'en-tête.</Card>
  </PageContent>
</PageScaffold>`;

const mobileHeaderCode = `const [sessionRunning, setSessionRunning] = useState(false);

<PageScaffold
  navbarTitle="Roadeo"
  title="Accueil"
  headerInfo={[
    { id: "streak", label: "12 jours", icon: "fire", ariaLabel: "Série de 12 jours" },
    { id: "xp", label: "1 480 XP", icon: "star", ariaLabel: "1 480 points d'expérience" },
  ]}
  hideMobileNavigation={sessionRunning}
  activeHref="/accueil"
  items={[
    { label: "Accueil", icon: "home", href: "/accueil" },
    { label: "Trajets", icon: "car", href: "/trajets" },
    { label: "Défis", icon: "award", href: "/defis" },
    { label: "Profil", icon: "user", href: "/profil" },
  ]}
>
  <PageContent>
    <Button onClick={() => setSessionRunning((running) => !running)}>
      {sessionRunning ? "Terminer la session" : "Démarrer une session"}
    </Button>
  </PageContent>
</PageScaffold>`;

const fr = {
  intro:
    "Gabarit d'application complet : barre de navigation responsive, en-tête de page, zone de contenu défilante et pied de page. Il orchestre le Navbar et accueille un PageContent pour construire un écran applicatif en quelques props.",
  sections: {
    basic: "Usage de base",
    titleFooter: "Titre et pied de page",
    frostedHeader: "En-tête en verre dépoli",
    mobileHeader: "En-tête mobile léger",
    api: "API",
  },
  frostedHeader: {
    title: "headerVariant frosted",
    description:
      "L'en-tête prend le verre de la carte frosted : même teinte, même flou, même liseré, et un fond opaque quand le navigateur ne sait pas flouter. Hauteur, marges et contenu ne changent pas. Sur mobile, le verre couvre aussi la zone sûre du haut.",
    content: "Le fond de page reste visible, flouté, sous l'en-tête.",
  },
  mobileHeader: {
    title: "Nom de l'app, pastilles et navigation masquable",
    description:
      "Sur mobile, l'en-tête se réduit au nom de l'app (navbarTitle, ou title à défaut) et aux pastilles headerInfo, posés sur le fond sans bandeau ; la navigation est une barre flottante aux coins squircle en bas. hideMobileNavigation la fait glisser hors de l'écran pendant une session plein écran. Ouvrez la vitrine sur un téléphone, ou en vue responsive à moins de 600 px, pour voir le rendu mobile.",
    start: "Démarrer une session",
    stop: "Terminer la session",
    hint: "Démarrez une session : la navigation glisse hors de l'écran et le contenu reprend toute la hauteur.",
  },
  demos: {
    basic: {
      title: "Écran applicatif",
      description:
        "Fournissez les items de navigation et un PageContent ; l'élément actif est déduit d'activeHref.",
    },
    titleFooter: {
      title: "title et footer",
      description:
        "title alimente l'en-tête de la zone de contenu, footer un pied de page centré en fin de page.",
    },
  },
  props: {
    subtitle: "Ligne de précision sous le titre de page. Non affichée sur mobile.",
    headerVariant:
      "Rendu de l'en-tête : surface (bandeau du thème sur tablette et bureau, sans bandeau sur mobile) ou frosted, le verre de la carte frosted, sur mobile comme sur bureau.",
    headerActions:
      "Actions de l'en-tête de page, dont actionsPlacement décide de la place. Sur mobile, à droite des pastilles headerInfo.",
    headerInfo:
      "Pastilles d'information de l'app (série, points…) : libellé, icône et texte lu optionnels. À droite du nom de l'app sur mobile, avant les actions de l'en-tête sur tablette et bureau. Une ou deux sur mobile.",
    hideMobileNavigation:
      "Masque la barre de navigation mobile, qui glisse hors de l'écran, et rend sa hauteur au contenu : pour une session plein écran. Sans effet sur tablette et bureau.",
    height:
      "Hauteur de l'ossature, transmise à la Navbar. À réduire quand la page est posée dans un cadre plutôt que dans la fenêtre.",
    items: "Éléments de navigation affichés dans la barre latérale ou la barre mobile.",
    title:
      "Titre principal de la page, affiché dans l'en-tête de la zone de contenu. Sur mobile, il tient lieu de nom de l'app sans navbarTitle, sinon il reste annoncé aux lecteurs d'écran sans être affiché.",
    titleLevel:
      "Niveau sémantique du titre de page : un titre h1 à h4, ou « text » pour un simple paragraphe, utile quand le gabarit est imbriqué dans une page qui a déjà son h1, comme la démo ci-dessus. La taille affichée ne change pas.",
    mainElement:
      "Balise de la zone de contenu : main par défaut, div quand le gabarit est imbriqué dans une page qui a déjà son main, comme les démos de cette page.",
    backgroundTone:
      "Couleur de la trame lave quand background vaut shapes : primary, ou accent comme le fond de cette vitrine. Sans effet sur la canopée.",
    backgroundAnimated:
      "false fige le fond : l'image d'affiche à la place de la vidéo de la canopée, une trame lave immobile. Pour l'économie de données ou un réseau lent. Le mouvement réduit du système fige toujours le fond, quelle que soit la valeur.",
    navbarTitle:
      "Nom de l'app : en haut de la barre latérale sur bureau, à gauche de l'en-tête léger sur mobile.",
    navbarTitleLevel:
      "Niveau sémantique du titre de la barre, transmis à Navbar en titleLevel. Le titre de page étant déjà un h1, préférez 2 ou « text ».",
    activeHref:
      "Route active, utilisée pour surligner l'élément courant et en déduire le sous-titre de page.",
    onNavigate: "Handler appelé lors de la sélection d'un élément de navigation.",
    userName: "Nom de l'utilisateur affiché dans la navigation.",
    onLogout: "Handler appelé lors de la déconnexion.",
    footer:
      "Pied de page affiché en fin de page, à la suite du contenu. Sur mobile, il est aussi dans le menu des paramètres.",
    settingsFooter:
      "Contenu affiché en pied du menu des paramètres sur mobile, transmis au SettingsMenu ; il remplace le footer qu'y bascule mobileFooterPlacement settings.",
    sidebarWidget: "Widget libre inséré dans la barre latérale de navigation.",
    infoHref:
      "Lien d'information exposé dans la navigation. Inutile avec un LegalLinks en footer, qui a déjà son bouton « i » sur mobile.",
    supportHref:
      "Lien vers la page de signalement de bug. Ajouté à la suite du footer sur grand écran, basculé dans la barre de réglages en mobile.",
    mobileFooterPlacement:
      "Emplacement du pied de page sur mobile. « settings » l'affiche dans le menu des paramètres ; « floating » ne l'affiche pas.",
    actionsPlacement:
      "Emplacement des headerActions : dans l'en-tête, ou empilées dans le coin haut droit de la coquille — sous le bouton des réglages en mobile, sous le sélecteur de langue en tablette et bureau. Réservé à des actions à la taille d'une icône.",
    background:
      "Fond de la zone de contenu : la canopée animée par défaut, ou la trame lave du ShapeBackground. En saison, le décor saisonnier du CanopThemeProvider se pose par-dessus ce fond, sous le contenu ; il est masqué sur cette page pour garder les démos lisibles.",
    children: "Contenu principal de la page, typiquement un PageContent.",
    skeleton:
      "Pose une frontière Suspense qui affiche un squelette de page pendant qu'une route lazy charge. false laisse la suspension remonter à la frontière du portail. Changer la valeur en cours de vie remonte tout le contenu, dont l'état local est perdu.",
  },
};

const en: typeof fr = {
  intro:
    "Complete application template: responsive navigation bar, page header, scrollable content area and footer. It orchestrates the Navbar and hosts a PageContent to build an application screen in a few props.",
  sections: {
    basic: "Basic usage",
    titleFooter: "Title and footer",
    frostedHeader: "Frosted glass header",
    mobileHeader: "Light mobile header",
    api: "API",
  },
  frostedHeader: {
    title: "headerVariant frosted",
    description:
      "The header takes the frosted card's glass: same tint, same blur, same rim, and an opaque background when the browser cannot blur. Height, margins and content do not change. On mobile, the glass also covers the top safe area.",
    content: "The page background stays visible, blurred, under the header.",
  },
  mobileHeader: {
    title: "App name, info pills and hideable navigation",
    description:
      "On mobile, the header boils down to the app name (navbarTitle, or title as a fallback) and the headerInfo pills, laid on the background without a banner; navigation is a floating squircle-cornered bar at the bottom. hideMobileNavigation slides it off screen during a full-screen session. Open the showcase on a phone, or in a responsive view under 600 px, to see the mobile rendering.",
    start: "Start a session",
    stop: "End the session",
    hint: "Start a session: the navigation slides off screen and the content takes the full height back.",
  },
  demos: {
    basic: {
      title: "Application screen",
      description:
        "Provide the navigation items and a PageContent; the active item is inferred from activeHref.",
    },
    titleFooter: {
      title: "title and footer",
      description:
        "title feeds the content area header, footer a centered footer at the end of the page.",
    },
  },
  props: {
    subtitle: "Clarifying line below the page title. Not shown on mobile.",
    headerVariant:
      "Header rendering: surface (theme banner on tablet and desktop, no banner on mobile) or frosted, the frosted card's glass, on mobile as on desktop.",
    headerActions:
      "Page header actions, whose position actionsPlacement decides. On mobile, to the right of the headerInfo pills.",
    headerInfo:
      "App info pills (streak, points…): label, optional icon and spoken text. To the right of the app name on mobile, before the header actions on tablet and desktop. One or two on mobile.",
    hideMobileNavigation:
      "Hides the mobile navigation bar, which slides off screen, and gives its height back to the content: for a full-screen session. No effect on tablet and desktop.",
    height:
      "Height of the frame, passed on to the Navbar. Lower it when the page sits inside a container rather than the viewport.",
    items: "Navigation items shown in the sidebar or the mobile bar.",
    title:
      "Main page title, shown in the content area header. On mobile, it stands in for the app name without navbarTitle; otherwise it is still announced to screen readers without being shown.",
    titleLevel:
      "Semantic level of the page title: an h1 to h4 heading, or “text” for a plain paragraph, useful when the template is nested in a page that already has its h1, like the demo above. The displayed size does not change.",
    mainElement:
      "Tag of the content area: main by default, div when the template is nested in a page that already has its main, like this page's demos.",
    backgroundTone:
      "Colour of the lava dot grid when background is shapes: primary, or accent like this showcase's background. No effect on the canopy.",
    backgroundAnimated:
      "false freezes the background: the poster image instead of the canopy video, a still lava dot grid. For data saving or a slow network. The system reduced-motion setting always freezes the background, whatever the value.",
    navbarTitle:
      "App name: at the top of the sidebar on desktop, on the left of the light header on mobile.",
    navbarTitleLevel:
      "Semantic level of the bar title, passed to Navbar as titleLevel. The page title already being an h1, prefer 2 or “text”.",
    activeHref:
      "Active route, used to highlight the current item and derive the page subtitle from it.",
    onNavigate: "Handler called when a navigation item is selected.",
    userName: "User name shown in the navigation.",
    onLogout: "Handler called on logout.",
    footer:
      "Footer shown at the end of the page, after the content. On mobile, it is also in the settings menu.",
    settingsFooter:
      "Content shown at the foot of the settings menu on mobile, passed on to the SettingsMenu; it replaces the footer that mobileFooterPlacement settings moves there.",
    sidebarWidget: "Free-form widget inserted into the navigation sidebar.",
    infoHref:
      "Information link exposed in the navigation. Not needed with a LegalLinks footer, which already has its “i” button on mobile.",
    supportHref:
      "Link to the bug report page. Appended after the footer on wide screens, moved into the settings bar on mobile.",
    mobileFooterPlacement:
      "Footer placement on mobile. “settings” shows it in the settings menu; “floating” does not show it.",
    actionsPlacement:
      "headerActions placement: inside the header, or stacked in the shell's top-right corner — under the settings button on mobile, under the language selector on tablet and desktop. Meant for icon-sized actions.",
    background:
      "Background of the content area: the animated canopy by default, or the ShapeBackground lava dot grid. In season, the CanopThemeProvider seasonal decor sits on top of this background, under the content; it is hidden on this page to keep the demos readable.",
    children: "Main page content, typically a PageContent.",
    skeleton:
      "Sets a Suspense boundary that shows a page skeleton while a lazy route loads. false lets the suspension bubble up to the portal's boundary. Changing the value at runtime remounts the whole content, losing its local state.",
  },
};

const texts = { fr, en };

export default function PageScaffoldDoc() {
  const t = texts[useDocLocale()];
  useHiddenSeasonalDecor();
  const propRows: PropRow[] = [
    {
      name: "items",
      type: "CanopNavbarItem[]",
      required: true,
      description: t.props.items,
    },
    {
      name: "title",
      type: "string",
      description: t.props.title,
    },
    {
      name: "titleLevel",
      type: '1 | 2 | 3 | 4 | "text"',
      defaultValue: "1",
      description: t.props.titleLevel,
    },
    {
      name: "navbarTitle",
      type: "string",
      description: t.props.navbarTitle,
    },
    {
      name: "navbarTitleLevel",
      type: '1 | 2 | 3 | 4 | "text"',
      defaultValue: "1",
      description: t.props.navbarTitleLevel,
    },
    {
      name: "activeHref",
      type: "string",
      description: t.props.activeHref,
    },
    {
      name: "onNavigate",
      type: "(href: string) => void",
      description: t.props.onNavigate,
    },
    {
      name: "userName",
      type: "string",
      description: t.props.userName,
    },
    {
      name: "onLogout",
      type: "() => void",
      description: t.props.onLogout,
    },
    {
      name: "footer",
      type: "ReactNode",
      description: t.props.footer,
    },
    {
      name: "settingsFooter",
      type: "ReactNode",
      description: t.props.settingsFooter,
    },
    {
      name: "sidebarWidget",
      type: "ReactNode",
      description: t.props.sidebarWidget,
    },
    {
      name: "supportHref",
      type: "string",
      description: t.props.supportHref,
    },
    {
      name: "infoHref",
      type: "string",
      description: t.props.infoHref,
    },
    {
      name: "mobileFooterPlacement",
      type: '"floating" | "settings"',
      defaultValue: '"settings"',
      description: t.props.mobileFooterPlacement,
    },
    {
      name: "actionsPlacement",
      type: '"header" | "floating"',
      defaultValue: '"header"',
      description: t.props.actionsPlacement,
    },
    {
      name: "background",
      type: '"canopy" | "shapes"',
      defaultValue: '"canopy"',
      description: t.props.background,
    },
    {
      name: "mainElement",
      type: '"main" | "div"',
      defaultValue: '"main"',
      description: t.props.mainElement,
    },
    {
      name: "backgroundTone",
      type: '"primary" | "accent"',
      defaultValue: '"primary"',
      description: t.props.backgroundTone,
    },
    {
      name: "backgroundAnimated",
      type: "boolean",
      defaultValue: "true",
      description: t.props.backgroundAnimated,
    },
    {
      name: "children",
      type: "ReactNode",
      required: true,
      description: t.props.children,
    },
    { name: "subtitle", type: "string", description: t.props.subtitle },
    { name: "headerActions", type: "ReactNode", description: t.props.headerActions },
    { name: "headerInfo", type: "CanopPageHeaderInfo[]", description: t.props.headerInfo },
    {
      name: "headerVariant",
      type: '"surface" | "frosted"',
      defaultValue: '"surface"',
      description: t.props.headerVariant,
    },
    {
      name: "hideMobileNavigation",
      type: "boolean",
      defaultValue: "false",
      description: t.props.hideMobileNavigation,
    },
    { name: "height", type: "string", defaultValue: '"100dvh"', description: t.props.height },
    { name: "skeleton", type: "boolean", defaultValue: "true", description: t.props.skeleton },
  ];

  return (
    <DocPage title="PageScaffold" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.basic}>
        <DemoCard
          title={t.demos.basic.title}
          description={t.demos.basic.description}
          code={basicCode}
          align="stretch"
        >
          <DemoScreen height={SCREEN_HEIGHT}>
            <PageScaffold
              height="100%"
              mainElement="div"
              navbarTitle="MonPortail"
              navbarTitleLevel="text"
              activeHref="/tableau-de-bord"
              items={demoItems}
              userName="Aurélie Martin"
            >
              <PageContent>
                <Card title="Bienvenue">Contenu principal de la page courante.</Card>
              </PageContent>
            </PageScaffold>
          </DemoScreen>
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.titleFooter}>
        <DemoCard
          title={t.demos.titleFooter.title}
          description={t.demos.titleFooter.description}
          code={titleFooterCode}
          align="stretch"
        >
          <DemoScreen height={SCREEN_HEIGHT}>
            <PageScaffold
              height="100%"
              mainElement="div"
              navbarTitleLevel="text"
              title="Espace client"
              titleLevel="text"
              activeHref="/documents"
              items={demoItems}
              userName="Aurélie Martin"
              supportHref="#"
              footer={
                <>
                  <Link href="#" size="small" color="muted">
                    Mentions légales
                  </Link>
                  <Link href="#" size="small" color="muted">
                    Conditions d’utilisation
                  </Link>
                </>
              }
            >
              <PageContent>
                <Card>Consultez et déposez vos documents.</Card>
              </PageContent>
            </PageScaffold>
          </DemoScreen>
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.frostedHeader}>
        <DemoCard
          title={t.frostedHeader.title}
          description={t.frostedHeader.description}
          code={frostedHeaderCode}
          align="stretch"
        >
          <DemoScreen height={SCREEN_HEIGHT}>
            <PageScaffold
              height="100%"
              mainElement="div"
              navbarTitle="MonPortail"
              navbarTitleLevel="text"
              title="Tableau de bord"
              titleLevel="text"
              headerVariant="frosted"
              activeHref="/tableau-de-bord"
              items={demoItems}
              userName="Aurélie Martin"
            >
              <PageContent>
                <Card variant="frosted">{t.frostedHeader.content}</Card>
              </PageContent>
            </PageScaffold>
          </DemoScreen>
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.mobileHeader}>
        <DemoCard
          title={t.mobileHeader.title}
          description={t.mobileHeader.description}
          code={mobileHeaderCode}
          align="stretch"
        >
          <PageScaffoldMobileHeaderDemo
            startLabel={t.mobileHeader.start}
            stopLabel={t.mobileHeader.stop}
            hint={t.mobileHeader.hint}
          />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.api}>
        <PropsTable rows={propRows} />
      </DocSection>
    </DocPage>
  );
}
