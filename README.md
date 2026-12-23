# CanopUI

Design system QVL-Studio — librairie de composants React partagée entre les portails de l'écosystème Studio.

> Fork de **CH-UI-Library v0.7.0** (QVL-CustHome). Librairie indépendante : elle suit sa propre vie de version, sans lien avec CustHome.

Paquet **`@canop/ui`** — dépôt [Azure DevOps](https://dev.azure.com/qvl-project/QVL-ToolBox/_git/CanopUI).
Miroir public à chaque release : [GitHub `QVL-ToolBox/CanopUI`](https://github.com/QVL-ToolBox/CanopUI) (un commit par version) et [npmjs](https://www.npmjs.com/package/@canop/ui).
2026-10-01 : renommage de `canopui` en `@canop/ui`, versions remises à 1.0.0 (API identique à `canopui` 0.1.1).

## Architecture

- **Stack** : React 19 · Vite 7 (library mode) · TypeScript · Vitest
- **Fondation** : wrapper autour de [MUI](https://mui.com) — les portails n'importent **jamais** MUI directement, uniquement `@canop/ui`
- **Tokens** : design tokens CanopUI exposés en CSS variables (`--canop-*`) et injectés dans le thème MUI (`cssVariables: { cssVarPrefix: "canop" }`)
- **Micro-frontends** : conçue pour être déclarée en `shared` singleton dans une architecture Module Federation — chargée une seule fois pour tout l'écosystème
- **Vitrine** : site de documentation maison (`vitrine/`), construit avec les composants CanopUI eux-mêmes — démos interactives, code source et référence des props pour chaque composant

## Installation

Le paquet **`@canop/ui`** est publié sur [npmjs](https://www.npmjs.com/package/@canop/ui) (registre par
défaut, aucune configuration). Les consommateurs épinglent la version en **exact** :

```bash
npm install @canop/ui
```

Le registre QVL (`https://npm.qvl-project.com/`, Verdaccio) reçoit les mêmes versions : les projets QVL qui
le pointent via `.npmrc` n'ont rien à changer.

**Une seule commande suffit.** React, MUI et Emotion sont les dépendances pair de la librairie, et
npm les installe automatiquement depuis sa version 7 : un projet consommateur ne déclare que
`@canop/ui`. Vérifié sur un projet vide — 90 paquets, aucun avertissement, et une application qui
n'a déclaré que `@canop/ui` passe le typage et se construit. Sous **Yarn**, en revanche, les
dépendances pair ne sont pas installées d'office : il faut alors ajouter `react`, `react-dom`,
`@mui/material`, `@emotion/react` et `@emotion/styled` à la main.

C'est **parce que** CanopUI déclare `@emotion/react` et `@emotion/styled` en dépendances pair que
la commande unique fonctionne, alors qu'aucun fichier de la librairie ne les importe : elles ne
servent qu'à MUI. npm **n'installe pas les dépendances pair d'une dépendance pair** — MUI arrive
donc, mais sans Emotion, et sa moindre importation casse la construction sur
`keyframes is not exported by ../zero-styled/index.js`. Les retirer d'ici, en se disant que MUI
les réclame de son côté, fait tomber le paquet installé de 90 à 39 : **essayé, mesuré, remis**.

Publication d'une nouvelle version : monter `version` dans `package.json` sur une branche `release/*` (gitflow) et la merger dans `main` — la pipeline pose le tag `vX.Y.Z` et publie. Les tags ne se posent pas à la main.
Procédure détaillée : voir [`docs/RELEASE.md`](docs/RELEASE.md).

## Usage

```tsx
import { CanopThemeProvider, Button } from "@canop/ui";
import "@canop/ui/styles.css";

function App() {
  return (
    <CanopThemeProvider>
      <Button variant="primary">Connexion</Button>
    </CanopThemeProvider>
  );
}
```

### Entrées et sorties animées — `Presence` / `PresenceItem`

`Presence` laisse un élément jouer sa sortie avant d'être retiré du DOM ; `PresenceItem` entre en
fondu depuis le bas, sort en glissant vers la droite (durée `base`, courbe `accelerate`) et, avec
`layout`, fait glisser ses voisins jusqu'à leur nouvelle place. Rien n'est animé au premier rendu,
et tout est coupé en mouvement réduit. Deux règles, sans quoi la sortie ne se joue pas :
`PresenceItem` est l'**enfant direct** de `Presence`, et sa `key` est **stable** — un id, jamais
un index. `mode="wait"` attend la fin d'une sortie avant l'entrée suivante : c'est le mode d'une
liste qui cède la place à son état vide (#45).

```tsx
import { EmptyState, Presence, PresenceItem } from "@canop/ui";

<Presence mode="wait">
  {tasks.length > 0 ? (
    <PresenceItem key="tasks" role="list">
      <Presence>
        {tasks.map((task) => (
          <PresenceItem key={task.id} role="listitem" ariaBusy={task.saving} layout>
            <TaskRow task={task} />
          </PresenceItem>
        ))}
      </Presence>
    </PresenceItem>
  ) : (
    <PresenceItem key="empty">
      <EmptyState title="Aucune tâche" animated={false} />
    </PresenceItem>
  )}
</Presence>;
```

Un enfant qui a sa propre animation d'entrée doit la couper dans un `PresenceItem`, sinon elle
s'ajoute à celle de l'item (ici `animated={false}` sur `EmptyState`).

`stagger` (en secondes) fait entrer les enfants en cascade selon leur position, et `appear` joue
cette entrée dès le premier rendu ; les deux sont coupés en mouvement réduit (#57).

### Grille bento — `BentoGrid` / `BentoTile`

Une colonne en mobile, puis `columns` colonnes ; chaque tuile prend `span` et `rowSpan`, fixes ou
par point de rupture, toujours ramenés au nombre de colonnes du palier. Une `BentoTile` est déjà un
`PresenceItem fill` : sous un `Presence`, elle entre en cascade, et une `Card fill` remplit sa
cellule, donc les tuiles d'une rangée ont la même hauteur (#57).

```tsx
<BentoGrid columns={{ md: 3 }} role="region" ariaLabel="Accueil">
  <Presence stagger={0.06} appear>
    <BentoTile key="chess" span={2} rowSpan={{ md: 2 }}>
      <Card variant="interactive" arrow fill title="Échecs">
        <Text variant="display">3</Text>
      </Card>
    </BentoTile>
    <BentoTile key="approvals">…</BentoTile>
    <BentoTile key="reviews">…</BentoTile>
    {alerts.length === 2 ? <BentoTile key="alerts" span={3}>…</BentoTile> : null}
  </Presence>
</BentoGrid>
```

Ici la `key` stable est portée par la `BentoTile`, enfant direct de `Presence` : c'est elle qui
joue la sortie de son `PresenceItem`.

Hors `Presence`, une `BentoTile` joue quand même son entrée (fondu et léger glissement) à son
montage, sans décalage en cascade ; seul le mouvement réduit la coupe. `columns` est typé
`CanopBentoColumns` : un nombre vaut une colonne en `xs` puis ce nombre dès `sm` (#57).

La flèche de `Card` (`arrow`) n'est rendue que sur `variant="interactive"` ; sur toute autre
variante, la prop est ignorée (#57).

### Verre liquide et action d'accent — `Card variant="frosted"`, `IconActionButton variant="accent"`

Pour poser du texte sur `CanopyBackground`, `Card variant="frosted"` est un verre liquide : teinte
translucide de `primary.light` à 15 % vers `accent.light` à 12 %, sans voile, fond flouté en
`blur(0.25rem) saturate(1.8)`, liseré spéculaire et ombre interne qui suivent le squircle, sans
ombre, rayon `xl`, rembourrage `md` puis `xl` dès `md`. Sous Chromium, les bords réfractent le fond
(filtre SVG dans `backdrop-filter`) ; ailleurs, le même verre sans réfraction. Un navigateur sans
`backdrop-filter` reçoit la même teinte sur une surface opaque. Sans `elevation`, tout est découpé
au squircle ; avec une `elevation` explicite, l'ombre prime et la réfraction est coupée. `tone`
n'en change pas le fond. La recette est réutilisable hors `Card` via les exports de
`src/liquidGlass/`, importables depuis `@canop/ui` : la recette de la carte
`FROSTED_CARD_LIQUID_GLASS` (en lecture seule), les valeurs `liquidGlassBackground`,
`liquidGlassBackdropFilter`, `liquidGlassFallbackBackground`, `LiquidGlassLayers`,
`useRefractionFilter`, `useRefractionSupport` et les types `CanopLiquidGlassParams`,
`CanopLiquidGlassLayersProps`, `CanopRefractionFilter`, `CanopRefractionTile`,
`UseRefractionFilterOptions`, `UseRefractionFilterResult`, `CanopRefractionSupport`. La carte de
déplacement est une lentille en tranches (quatre coins, quatre bords d'un pixel étirés, centre
neutre sans image) : Chromium renvoie les images d'un filtre au processus graphique à chaque image
affichée, elles doivent donc rester minuscules. Les tranches ne dépendent que du rayon et du biseau,
sont peintes une fois et partagées entre surfaces de toutes tailles ; le `url(#id)` propre à chaque surface passe en `style` inline pour que le `sx` reste
commun à toutes les cartes.

`StatCard variant="frosted"` est posée sur une `Card variant="frosted"` aux réglages par défaut :
même verre, même rayon, même marge intérieure ; seul le contenu diffère.

Pour détacher une action secondaire mais désirable, `IconActionButton variant="accent"` : fond
`accent.main`, glyphe `accent.contrastText`, même rendu dans les deux thèmes (#88).

```tsx
<CanopyBackground>
  <Card variant="frosted" title="Bonjour Martin" subtitle="Trois revues vous attendent">
    <IconActionButton icon="download" variant="accent" ariaLabel="Télécharger le rapport" />
  </Card>
</CanopyBackground>
```

### En-tête mobile léger — `headerInfo`, `hideMobileNavigation`

Sur mobile (sous `sm`), `PageScaffold` n'a plus de bandeau : une ligne posée sur le fond porte le nom
de l'app (`navbarTitle`, ou `title` à défaut, en Titan One couleur primaire) et, à droite, les
pastilles `headerInfo` ; la navigation est une barre vert foncé flottante en bas, aux coins squircle, onglets à libellé,
onglet actif en pastille claire (coins squircle rétablis en 2.6.3). `hideMobileNavigation` la fait glisser hors de l'écran pendant une
session plein écran et rend sa hauteur au contenu. Tablette et bureau inchangés (#393).

```tsx
<PageScaffold
  navbarTitle="Roadeo"
  headerInfo={[
    { id: "streak", label: "12 jours", icon: "fire", ariaLabel: "Série de 12 jours" },
    { id: "xp", label: "1 480 XP", icon: "star" },
  ]}
  hideMobileNavigation={sessionRunning}
  items={tabs}
>
  {children}
</PageScaffold>
```

### En-tête en verre — `headerVariant="frosted"`

`headerVariant` (`"surface"` par défaut, rendu inchangé) passe l'en-tête de `PageScaffold` au verre de la
carte `frosted`, sur mobile comme sur bureau : mêmes paramètres du moteur (`FROSTED_CARD_LIQUID_GLASS`),
liseré spéculaire en bas, fond opaque sans `backdrop-filter`. Hauteur et marges identiques (2026-12-23, #413).

```tsx
<PageScaffold navbarTitle="Roadeo" headerVariant="frosted" items={tabs}>
  {children}
</PageScaffold>
```

### Focus — pas de style propre, le survol au clavier

Les composants n'ont aucun style de focus : un clic ne laisse ni anneau ni halo. Au clavier,
un composant prend exactement son style de survol ; sans survol, il ne change pas. Un champ en
cours de saisie garde son aspect. Pour un élément maison, `withoutFocusRing` et
`hoverOrKeyboardFocus()` appliquent la même règle. Détails :
[docs/THEMING.md](docs/THEMING.md#focus--le-survol-rien-de-plus), démonstration : vitrine `#/docs/focus`.

### Thème saisonnier — `season` et `HalloweenDecor`

`CanopThemeProvider` habille seul le portail aux couleurs d'Halloween du 15 octobre au
1er novembre, et de Noël du 15 décembre au 15 janvier, chaque année, et pose le décor animé
de la saison, au-dessus du fond de `PageScaffold` et sous le contenu, à l'exception de la
sorcière et des araignées d'Halloween, de la guirlande du haut et du traîneau de Noël, qui passent au premier plan :
aucune intégration côté portail. `season="halloween"` ou `season="christmas"` force la saison, `season={null}` la coupe,
`seasonalDecor={false}` garde la palette sans le décor. Détails :
[docs/THEMING.md](docs/THEMING.md#thème-saisonnier).

### Sous-chemin `@canop/ui/map`

Le composant `Map` (carte vectorielle MapLibre) est isolé sur le sous-chemin `@canop/ui/map`.
`maplibre-gl` est sa **seule peer dependency, optionnelle** : les projets sans carte n'ont rien à
installer. Les projets qui affichent une carte l'installent et importent la feuille de style
MapLibre, non embarquée dans `@canop/ui/styles.css` :

```bash
npm install maplibre-gl
```

> ⚠️ **Si elle manque, la construction échoue sur un message peu parlant** :
> `"NavigationControl" is not exported by "__vite-optional-peer-dep:maplibre-gl:@canop/ui"`. Il veut
> dire que `maplibre-gl` est absent. L'échec est **délibérément au build** et non à l'exécution :
> un import de namespace laisserait passer la construction, et la carte ne casserait qu'une fois
> en ligne.

```tsx
import { Map } from "@canop/ui/map";
import "maplibre-gl/dist/maplibre-gl.css";

<Map center={{ lat: 49.4431, lng: 1.0993 }} markers={markers} />;
```

> ⚠️ **Le greffon `canopyVideo()` est aussi nécessaire à la carte** (voir « Fond de canopée » plus
> bas). Depuis `canopui` 0.0.1, il sert les deux fichiers du *worker* de MapLibre, que **l'empaqueteur
> n'émet pas** : MapLibre 6 les résout comme fichiers voisins de son propre module, par une forme
> qu'aucun empaqueteur ne sait analyser statiquement. Sans lui, la carte **se dessine vide en
> production** — fond et boutons de zoom, aucune tuile — alors qu'elle marche parfaitement en
> développement, où Vite sert les vrais fichiers depuis `node_modules`. Le nom du greffon ne dit
> donc plus tout ce qu'il fait ; le renommer serait une rupture, ce sera pour une version mineure.

Le **style de la carte est celui du design system** : il est généré depuis `tokens` par
`buildCanopMapStyle(mode, tiles)`, suit le thème clair ou sombre sans configuration, et réserve la
couleur vive aux données. Les tuiles vectorielles viennent par défaut d'[OpenFreeMap](https://openfreemap.org)
(schéma OpenMapTiles, sans clé d'API) ; la prop `tiles` change de source sans toucher au style —
une source auto-hébergée par QVL se branche en une ligne :

```tsx
<Map center={center} tiles={{ url: "https://tuiles.qvl-project.com/planet" }} />
```

> ⚠️ **Portails sous Vite** : ajouter `optimizeDeps: { exclude: ["maplibre-gl"] }` à la config.
> L'optimiseur de dépendances réécrit le paquet et perd son *worker* : la carte ne démarre alors
> jamais, **sans erreur visible dans la page**.

Le rendu est **WebGL 2**, c'est-à-dire l'affaire de l'appareil du visiteur, pas de l'hébergeur :
les mobiles récents le font nativement, les postes verrouillés (VDI, bureau à distance) parfois pas.
Le composant le détecte au montage et, à défaut, rend un panneau lisible avec un lien vers la
position — la page n'affiche jamais un trou. Sur mobile, la carte demande **deux doigts** pour être
déplacée (`gestures="cooperative"`, le défaut) afin que le doigt qui glisse continue de faire
défiler la page ; `gestures="direct"` convient quand la carte est le contenu principal de l'écran.

### Fond de canopée — un greffon Vite, rien à recopier

Depuis `canopui` 0.0, `PageScaffold` est habillé par défaut par `CanopyBackground` : une canopée filmée
du sol vers le zénith, rendue sous Blender, en deux scènes — une par thème. Les six fichiers
sont **livrés dans le paquet** sous `dist/assets/video/` : pour chaque thème, un WebM et un MP4
en 1080p (`canopy-<mode>.webm/.mp4`, WebM de 4,8 Mo en sombre et 6,4 Mo en clair) et l'image
d'affiche (`canopy-<mode>-poster.jpg`).

Ils ne peuvent pas passer par le bundle du consommateur : Vite **inline en base64 tout asset
qu'un module référence**, et des dizaines de Mo de vidéo deviendraient une chaîne de caractères
encore plus lourde, chargée d'un bloc. Ils sont donc servis comme des fichiers, depuis `CANOPY_ASSET_BASE`, soit
`/canopui/video` — et c'est **le greffon livré avec la librairie** qui s'en charge, en
développement comme au build :

```ts
// vite.config.ts
import { canopyVideo } from "@canop/ui/vite";

export default defineConfig({
  plugins: [react(), canopyVideo()],
});
```

Une ligne, et rien d'autre : en développement un middleware sert les scènes depuis
`node_modules`, et au build elles sont recopiées dans `dist/canopui/video`. Aucun fichier à
dupliquer dans le dépôt du portail, et un consommateur extérieur les a du seul fait d'avoir
installé le paquet.

Sans le greffon, le fond reste noir — l'échec est immédiat et visible, pas silencieux.

> ⚠️ Le greffon est **ESM seul**. Un portail dont le `package.json` n'a pas `"type": "module"` le
> charge par `require` et n'arrive alors même plus à lire sa propre config Vite. Les quatre
> portails CustHome et ProjectCenter sont tous en modules ES, donc aucun n'est concerné.

Pour servir les scènes ailleurs — un CDN QVL, un autre préfixe, un cache long terme sur un domaine à part — la base se remplace sans toucher au composant :

```tsx
import { CanopyBackground, canopyScenesFrom } from "@canop/ui";

const scenes = canopyScenesFrom("https://cdn.qvl-project.com/canopy");

<CanopyBackground scenes={scenes} />;
```

Un portail qui sert les scènes depuis un CDN doit y héberger les six fichiers.

Un navigateur ne lit qu'**une seule vidéo** à la fois, celle du thème actif, toujours en 1080p :
ni pause automatique, ni baisse de résolution. L'affiche est peinte d'abord, puis la vidéo
apparaît en fondu dès sa première image jouée. L'ordre des sources est décidé par
`mediaCapabilities` : le WebM (VP9, plus léger) passe en premier, sauf quand le navigateur
annonce que le VP9 n'est pas décodé de façon économe (`powerEfficient`, autrement dit sans la
carte graphique) alors que le H.264 l'est. Le MP4 passe alors devant. Les MP4 sont en faststart,
lisibles avant la fin du téléchargement. Rien n'est joué avec `animated={false}` ou quand
l'utilisateur a demandé un mouvement réduit : l'image d'affiche est rendue à la place.
Dans `PageScaffold`, `backgroundAnimated={false}` fait de même pour le fond de page (économie de
données, réseau lent) ; le mouvement réduit prime toujours, quelle que soit la valeur (#393).

Un portail qui ne veut pas de ce fond passe en un mot au `ShapeBackground`, une trame de points
traversée de masses lumineuses façon lampe à lave, teintée de `primary` (ou d'`accent` avec
`backgroundTone="accent"`, également accepté par `Layout`) et calée sur le thème clair ou sombre
courant (animée à 30 images par seconde, en pause hors écran ou onglet masqué, image fixe en
mouvement réduit) :

```tsx
<PageScaffold items={items} background="shapes" backgroundTone="accent">
  {children}
</PageScaffold>
```

## Module Federation

La lib est conçue pour être partagée en singleton entre les micro-frontends. Configuration `shared` recommandée ([@module-federation/vite](https://github.com/module-federation/vite)), identique côté host et remotes :

```ts
federation({
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
    "@canop/ui": { singleton: true },
  },
})
```

`react`, `react-dom` et `@canop/ui` ne sont alors chargés qu'une fois pour tout l'écosystème : les remotes utilisent l'instance React et le `CanopThemeProvider` du host. POC fonctionnel : [poc/module-federation](poc/module-federation/README.md).

## Développement

```bash
npm install
npm run vitrine  # vitrine CanopUI (doc + démos) sur http://localhost:61000
npm test         # tests unitaires
npm run build    # build de la lib (dist/)
```

La version **0.0** de `canopui` est une version **majeure** : l'API publique est rebrandée (`Ch*` → `Canop*`)
**sans alias de rétrocompatibilité**, et l'essentiel des ruptures est automatisable par le codemod.
Ce qu'elle change, rupture par rupture, est dans [`CHANGELOG.md`](CHANGELOG.md) — section
`## [0.0.0]`, sous « Migration » pour la marche à suivre. Le journal du chantier, ses pièges et ses
décisions tranchées : [`docs/archive/CHANTIER-3.0.md`](docs/archive/CHANTIER-3.0.md).

## Jalons franchis

1. Socle technique (Vite lib mode, tests, CI)
2. Design tokens & thème CustHome
3. Composants v1 : Button, TextField, Feedback, Card, Layout, Spinner
4. Vitrine CanopUI (site de doc maison)
5. Distribution via registry npm privé (Verdaccio) + compatibilité Module Federation
6. Adoption par les portails CustHome et ProjectCenter
7. Identité propre en 0.0 : squircles, typographie, carte, fond de canopée, pièces de jeu
