# Theming CanopUI

## Principe

Les design tokens sont définis dans `src/tokens/` (palette claire et sombre, typographie, spacing, radius, shadows, motion, breakpoints) et exposés de deux façons :

1. **Objet TypeScript typé** — `import { tokens } from "@canop/ui"`
2. **CSS variables `--canop-*`** — générées au runtime par MUI (`createTheme({ cssVariables: { cssVarPrefix: "canop" } })`)

Les composants MUI résolvent leurs couleurs via `var(--canop-palette-*)` au runtime : aucune valeur n'est figée dans le rendu, ce qui rend le thème surchargeable sans rebuild.

En plus des variables générées par MUI, le thème pose sur `:root` (via `CssBaseline`) les familles de variables suivantes, consommées directement par les composants CanopUI :

| Famille | Exemples |
|---|---|
| Ombres | `--canop-shadow-e1` → `--canop-shadow-e5` |
| Durées de motion | `--canop-motion-duration-instant`, `-fast`, `-base`, `-slow`, `-slower` |
| Courbes de motion | `--canop-motion-ease-standard`, `-organic`, `-decelerate`, `-accelerate`, `-spring-soft` |
| Rayons | `--canop-radius-xs` → `--canop-radius-2xl`, `--canop-radius-pill` |
| Espacements | `--canop-spacing-3xs` → `--canop-spacing-4xl` |

Le thème étend également la palette MUI : couleur `accent`, jeu de surfaces `surface.sunken | base | raised | overlay`, et textes `text.onPrimary` / `text.onAccent`. Le breakpoint `xl` est désactivé (`lg` est le dernier palier).

## Échelle des titres

`tokens.typography.heading` porte six paliers, gamme modulaire de raison 1,333, tous en Titan One (graisse 400, interligne `tight`). Chaque palier est un objet de style complet (`fontSize`, `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing`), utilisable tel quel en `sx`.

| Token | Taille | Crénage | Palier `Heading` |
|---|---|---|---|
| `heading.h1` | `4.21rem` | `tightest` | `size={1}` |
| `heading.h2` | `3.158rem` | `tighter` | `size={2}` |
| `heading.h3` | `2.369rem` | `tight` | `size={3}` |
| `heading.h4` | `1.777rem` | `snug` | `size={4}` |
| `heading.h5` | `1.333rem` | `compact` | `size={5}` |
| `heading.h6` | `1rem` | `normal` | `size={6}` |

La prop `size` de `Heading` choisit l'apparence, la prop `level` (1 à 4) choisit la balise : les deux sont indépendantes, et `size` accepte aussi une valeur par point de rupture (`size={{ xs: 6, md: 4 }}`).

Le thème MUI reprend `h1` à `h5` sur `theme.typography` ; `theme.typography.h6` reste celui de MUI, le sixième palier n'étant exposé que par les tokens et par `Heading`.

## Usage dans un portail

```tsx
import { CanopThemeProvider } from "@canop/ui";
import "@canop/ui/styles.css";

function App() {
  return (
    <CanopThemeProvider>
      <Routes />
    </CanopThemeProvider>
  );
}
```

`CanopThemeProvider` rend lui-même `<CssBaseline />` : ne pas le rajouter. L'import de `@canop/ui/styles.css` est requis — il embarque la police Chivo auto-hébergée par la librairie (aucun appel réseau vers Google Fonts).

## Bascule clair / sombre au runtime

Les palettes claire et sombre sont fournies par la lib. `CanopThemeProvider` gère la bascule au runtime, persistée dans `localStorage` et capable de suivre le réglage système.

```tsx
import { CanopThemeProvider } from "@canop/ui";

// defaultMode : "system" (défaut) | "light" | "dark"
<CanopThemeProvider defaultMode="light">
  <App />
</CanopThemeProvider>;
```

Le hook `useCanopTheme()` donne accès au mode et à sa bascule depuis n'importe quel composant sous le provider :

```tsx
import { useCanopTheme } from "@canop/ui";

function ThemeToggle() {
  const { resolvedMode, toggleMode } = useCanopTheme();
  return (
    <button onClick={toggleMode}>
      {resolvedMode === "dark" ? "Passer en clair" : "Passer en sombre"}
    </button>
  );
}
```

`useCanopTheme()` renvoie `{ mode, resolvedMode, season, setMode, toggleMode }` :

- `mode` — la préférence choisie (`"light" | "dark" | "system"`)
- `resolvedMode` — le mode effectivement appliqué (`"light" | "dark"`), avec `"system"` résolu via `prefers-color-scheme` et re-résolu si le réglage système change en cours de session
- `setMode(mode)` — fixe explicitement la préférence
- `toggleMode()` — alterne clair ⇄ sombre
- `season` — la saison effectivement appliquée (`"halloween" | "christmas" | null`), en lecture seule : la saison du calendrier sans prop `season`, la valeur de la prop sinon

Appelé hors d'un `CanopThemeProvider`, `useCanopTheme()` lève une erreur explicite.

### Ce que change la bascule dans une appli

Depuis la 3.0, changer de mode ne rend plus l'arbre React : `CanopThemeProvider` pose `data-canop-mode="light" | "dark"` sur `<html>`, et les variables `--canop-*` prennent leurs valeurs du mode. L'objet thème MUI reste le même dans les deux modes.

| Besoin | À utiliser | À ne plus utiliser |
|---|---|---|
| Connaître le mode | `useCanopTheme().resolvedMode` | `useTheme().palette.mode`, toujours `"light"` |
| Lire une couleur | `var(--canop-palette-primary-main)`, ou `theme.vars.palette.primary.main` (voir [MIGRATION-3.0](MIGRATION-3.0.md) pour le typage) | `theme.palette.primary.main`, valeur claire figée |
| Style propre au sombre | `theme.applyStyles("dark", { … })` | `theme.palette.mode === "dark" ? … : …` |
| Changer de mode | `setMode`, `toggleMode` | `useColorScheme()` de MUI, non synchronisé |

`createCanopTheme(mode)` passé à un `ThemeProvider` de MUI, et un `CanopThemeProvider` imbriqué dans un autre, gardent un objet thème propre à leur mode. Les variables `--canop-*`, elles, suivent toujours le mode de la page : un provider imbriqué ne change pas les couleurs des composants qui les lisent. En rendu serveur, poser `data-canop-mode` sur `<html>` dans le HTML envoyé, sinon la page s'affiche en clair avant l'hydratation. Dans les tests, un faux `matchMedia` doit fournir `addListener` et `removeListener`.

### Props de `CanopThemeProvider`

| Prop | Type | Défaut | Rôle |
|---|---|---|---|
| `mode` | `"light" \| "dark"` | — | Mode **forcé** (composant contrôlé) : la bascule runtime et l'écriture en `localStorage` sont alors désactivées |
| `defaultMode` | `"light" \| "dark" \| "system"` | `"system"` | Préférence initiale si rien n'est stocké |
| `storageKey` | `string \| null` | `"canop-theme-mode"` | Clé de persistance ; `null` désactive la persistance |
| `season` | `"halloween" \| "christmas" \| null` | — | Absente : saison du calendrier, lue au montage. `"halloween"` ou `"christmas"` la force, `null` coupe toute saison (voir « Thème saisonnier ») |
| `seasonalDecor` | `boolean` | `true` | `false` garde la palette de la saison sans le décor animé rendu par le provider |

### Persistance

La préférence est persistée sous la clé `canop-theme-mode`. **Il n'existe aucun repli sur une clé antérieure** : une préférence stockée par une version précédente de la librairie n'est pas relue ni migrée, l'utilisateur repart de `defaultMode`.

Les accès à `localStorage` sont protégés : environnement sans `window` (SSR) ou stockage indisponible (mode privé, cookies bloqués) ne font pas planter le provider, ils retombent simplement sur `defaultMode`.

## Thème saisonnier

`CanopThemeProvider` habille seul le portail aux couleurs de la saison en cours, en clair comme en sombre, et pose avec `PageScaffold` le décor animé qui va avec : aucun code n'est à écrire côté portail. Deux saisons existent (`CanopSeason`) : `"halloween"` du 15 octobre au 1er novembre inclus, `"christmas"` du 15 décembre au 15 janvier inclus. Hors saison, le rendu est strictement celui de la palette CanopUI.

| Saison | Mode | Palette | Identité |
|---|---|---|---|
| Halloween | Clair | `paletteHalloween` | Parchemin de grimoire : fond `#fbf3e6`, citrouille brûlée `#a8430a`, violet `#5f4682`, maïs bonbon `#f2a516` |
| Halloween | Sombre | `paletteHalloweenDark` | Nuit de la Canopée : fond `#100b16`, citrouille `#ff8a1f`, violet de sorcière `#a58bd6`, ectoplasme `#a3e35b` |
| Noël | Clair | `paletteChristmas` | Neige fraîche : fond `#f6f9fb`, rouge canneberge `#b3262e`, vert sapin `#1f5d43`, or doux `#c99a2e` |
| Noël | Sombre | `paletteChristmasDark` | Nuit d'hiver : fond `#0c1420`, rouge clair `#ff6b6b`, vert sapin clair `#6fcf97`, or `#f3c969` |

Les palettes saisonnières ont exactement la structure de `palette` et `paletteDark`, et sont aussi exposées par `tokens`. `success`, `warning`, `error` et `info` gardent les valeurs de la palette CanopUI. En sombre et pour Halloween seulement, les titres `h1` à `h6` prennent une lueur douce de `primary.main`, sans changer de police.

### Activation automatique

```tsx
<CanopThemeProvider>
  <App />
</CanopThemeProvider>
```

À partir de 1.3.1, sans prop `season`, le provider applique `canopSeasonAt(new Date())` : chaque saison revient seule chaque année, sans redéploiement. `canopSeasonAt(date)` reste exportée, fonction pure qui renvoie, en heure locale et quelle que soit l'année, `"halloween"` du 15 octobre au 1er novembre inclus, `"christmas"` du 15 décembre au 15 janvier inclus (à cheval sur deux années), et `null` sinon.

La date est lue **une seule fois, au montage du provider** : un onglet ouvert le 14 octobre ne passe en Halloween qu'au prochain chargement, et un onglet resté ouvert le 2 novembre garde la saison jusqu'au rechargement ; de même pour Noël le 14 décembre et le 16 janvier.

### Forcer, désactiver, garder la palette sans le décor

| Besoin | Usage |
|---|---|
| Suivre le calendrier | pas de prop `season` |
| Forcer, pour une recette ou une démo | `season="halloween"` ou `season="christmas"` |
| Tout couper : palette CanopUI et aucun décor | `season={null}` |
| Palette de la saison sans le décor animé | `seasonalDecor={false}` |

`useCanopTheme().season` lit la saison effectivement appliquée (`"halloween"`, `"christmas"` ou `null`), résolue depuis le calendrier ou depuis la prop, en lecture seule : il n'existe ni setter ni persistance.

### Décor intégré au provider

Quand la saison appliquée vaut `"halloween"` et que `seasonalDecor` n'est pas à `false`, le décor `HalloweenDecor` en densité `medium` est posé sans rien envelopper, en deux calques fixés à l'écran, `aria-hidden` et transparents aux clics :

| Calque | Rendu par | Position |
|---|---|---|
| Supérieur : sorcière et araignées | le provider, une seule fois | dans `document.body`, en `theme.zIndex.tooltip + 1`, au-dessus de tout, dialogues et menus compris |
| Scène : ciel, fantômes, toiles, tombes, citrouilles | `PageScaffold`, juste après son fond | au-dessus du fond (`canopy` ou `shapes`), sous l'en-tête et le contenu |
| Scène, en repli | le provider, seulement si aucun `PageScaffold` n'est monté | derrière tout le contenu de la page |

`PageScaffold` s'inscrit auprès du provider au montage, avant l'affichage, et se désinscrit au démontage : la scène n'apparaît jamais en double. Si plusieurs `PageScaffold` sont montés en même temps, seul le premier inscrit porte la scène.

Le repli, pour un écran sans `PageScaffold` comme une page de connexion, est en `z-index: -1` sous la racine du document : c'est la seule position qui le garde sous un contenu non positionné. Il n'est donc visible qu'à travers les zones sans fond opaque : un conteneur de page à fond plein le masque, le fond de `body` posé par `CssBaseline` suffit. Si `html` reçoit aussi un fond, le repli est masqué.

Pas de double décor : sous un provider qui gère le décor d'Halloween, un `<HalloweenDecor scope="viewport">` posé par le portail, comme dans l'intégration manuelle de la 1.3.0, ne rend que ses enfants ; en période de Noël, il reste rendu. Les décors en `scope="container"`, bornés à un composant, restent toujours rendus. Un `CanopThemeProvider` imbriqué ne rajoute ni scène ni calque supérieur.

Décision du 2026-10-13 : à partir de 1.3.1, saison et décor automatiques, scène portée par `PageScaffold` au-dessus de son fond et calque supérieur par le provider, plus aucune intégration côté portail (#159).

### Décor de Noël

Quand la saison appliquée vaut `"christmas"` et que `seasonalDecor` n'est pas à `false`, le provider et `PageScaffold` posent une scène unique, aux mêmes places que la scène d'Halloween (dans `PageScaffold` au-dessus de son fond, ou en repli derrière toute la page), et le provider pose une seule fois un calque supérieur qui contient la guirlande du haut et le traîneau du père Noël, dessiné devant elle : **seuls la guirlande et le traîneau passent au premier plan**, au même niveau que la sorcière d'Halloween (dans `document.body`, en `theme.zIndex.tooltip + 1`, au-dessus du contenu, de la navigation, des dialogues, des menus et des info-bulles) ; tout le reste du décor reste sous le contenu. Il n'existe pas de composant public de Noël.

- **Ciel** : en sombre seulement, un ciel étoilé discret dont les étoiles scintillent par trois groupes.
- **Traîneau, au premier plan** : toutes les 53 s environ (premier passage environ 7 s après l'apparition du décor), le traîneau du père Noël et ses trois rennes en file traversent le haut de l'écran en arc, devant le contenu, sans jamais s'arrêter : montée, courbe, descente, avec un léger tangage, une taille qui grandit puis diminue (approche puis éloignement) et une traînée dorée discrète. Largeur `clamp(6rem, 13vw, 10.5rem)` (6 rem sur mobile) ; il entre et sort entièrement hors de l'écran, le fondu d'apparition et de disparition se fait hors champ. Les rennes bondissent comme dans les films, en vague de l'avant vers l'arrière de l'attelage : à chaque foulée de 0,9 s, tout le renne monte et retombe en arc (museau qui se lève à l'impulsion, plonge à la descente) pendant que ses pattes, articulées au genou et au jarret, se lancent, se replient sous le poitrail puis se regroupent sous le corps ; sur petit écran ou machine modeste, leurs pattes restent figées dans une pose de vol. Le calque supérieur est `aria-hidden`, transparent aux clics et sans effet sur le défilement ni la mise en page ; le traîneau n'est pas rendu sous `prefers-reduced-motion`, le calque restant posé pour la guirlande, fixe et allumée.
- **Neige** : 36 flocons sur trois plans de profondeur (petits points lointains, points moyens, gros points et cristaux sur les bords), qui tombent en se balançant doucement ; 18 sur petit écran ou machine modeste. En clair, les flocons portent une teinte et un halo bleutés pour rester visibles sur le fond blanc.
- **Guirlande, au premier plan** : une guirlande lumineuse court d'un bord à l'autre du haut de l'écran, dans le calque supérieur, derrière le traîneau ; elle passe donc devant le haut de la page, dialogues et menus compris, sur ses 3 rem environ, en festons irréguliers accrochés au bord supérieur (la coque n'a pas de barre en haut : navigation latérale en bureau et tablette, barre flottante en bas sur mobile). Motif de 30 rem répété (24 ampoules, 12 sur petit écran ou machine modeste, toujours un multiple de 4), qui ne se déforme à aucune largeur ; creux d'environ 2 rem, ampoules comprises moins de 3 rem. Sous le point de rupture `sm`, la guirlande est 1,125 fois plus grande qu'en bureau (motif de 33,75 rem, ampoules d'environ 7 px de large, deux festons sur un écran de 360 px, moins de 3,4 rem de haut halo compris). Ampoules rouges, or, vertes et claires, plus lumineuses en sombre, chacune entourée d'un halo de sa couleur (un halo intérieur et un halo large). Les couleurs défilent de gauche à droite en chenillard : toutes les 0,30 s, chaque couleur glisse d'une ampoule vers la droite par un fondu enchaîné de 0,15 s (cycle de 1,2 s, environ 3,3 changements par seconde). Ce rythme est un choix de Martin du 2026-12-08 : ce sont des fondus enchaînés de couleur sur de petites ampoules, pas des éclairs plein écran, et le mouvement réduit fige les lumières. Quatre calques de lumières superposés, chacun décalé d'une ampoule, se relaient en fondu croisé ; dessous, un verre éteint garde la forme de chaque ampoule. Jamais de clignotement : à tout instant une couleur est pleinement allumée ou en train de céder la place à la suivante. Le chenillard de la guirlande tourne aussi sur petit écran ou machine modeste ; sous `prefers-reduced-motion`, un seul calque, toutes les ampoules allumées et fixes.
- **Sol** : une fine ligne de congères, de l'ordre de 4 % de la hauteur de l'écran (moins sur mobile), et de petits bosquets de sapins enneigés sur les bords, de tailles et de profondeurs variées, immobiles. Les deux grands sapins de premier plan portent deux rangs de petites lumières qui épousent leurs étages, le petit sapin de devant à gauche un rang (un rang par grand sapin sur petit écran ou machine modeste) ; leurs couleurs défilent de gauche à droite le long de chaque rang, au même rythme que la guirlande (y compris sur les sapins dessinés en miroir), petit écran et machine modeste compris. Un bonhomme de neige immobile, bonnet rouge et écharpe verte, se tient dans le bosquet de droite, entre le grand et le petit sapin ; plus petit sur machine modeste. Sous le point de rupture `sm`, il mesure 1,875 rem de large et se tient juste à gauche du grand sapin de droite, le petit sapin du fond se décalant à sa gauche pour ne pas le chevaucher. Le sol se pose au-dessus de la barre de navigation mobile de `PageScaffold` (variable `--canop-page-bottom-inset`) ; sous cette barre, une bande de neige unie.
- Le centre reste calme : seuls de petits flocons le traversent ; les gros flocons, les sapins et le bonhomme de neige restent sur les bords, la guirlande sur le haut.
- Mêmes règles que la scène d'Halloween : SVG et CSS, couleurs par `var(--canop-palette-*)` et `color-mix`, animations limitées aux transformations et à `opacity`, sans `filter` ni `box-shadow` (halos dessinés en dégradé ou en tracé statique), aucun clignotement, chargement à la demande, apparition différée, pause quand l'onglet est masqué ou le calque hors écran, `aria-hidden` et transparent aux clics. Sous `prefers-reduced-motion` : pose fixe, neige figée, pas de traîneau, lumières allumées et fixes.
- Une carte `frosted` (flou d'arrière-plan) posée sur le décor recalcule son flou à chaque image tant que la neige tombe derrière elle : sur une page qui en aligne beaucoup, préférer les variantes opaques.
- Réglage interne, non public : la durée d'un pas du chenillard (guirlande et sapins) se lit dans la propriété CSS `--canop-christmas-chase-step`, en repli `0.3s` ; la page « Thème de Noël » de la vitrine la pose sur `document.documentElement` depuis un curseur de réglage (0,15 à 1,5 s par pas, 0,30 s par défaut, avec un avertissement en dessous de 0,30 s), le temps de la visite. La valeur par défaut du curseur (`DEFAULT_STEP` de `useChaseSpeedTuning`) est à garder alignée sur `CHASE_STEP` de `lightsSx.ts`. Les portails ne la définissent pas.

Décisions du 2026-12-08 :

- Saison de Noël du 15 décembre au 15 janvier inclus, palettes `paletteChristmas` (clair) et `paletteChristmasDark` (sombre).
- Sous le contenu : neige, étoiles en sombre, fine ligne de congères au-dessus de la barre mobile, sapins immobiles dont certains éclairés, bonhomme de neige immobile dans le bosquet de droite.
- Au premier plan, à la demande de Martin : le traîneau et la guirlande, seuls, dans un calque supérieur posé une fois par le provider au niveau de la sorcière d'Halloween.
- Lumières en chenillard à 0,30 s par pas, choix de Martin : fondus de couleur sur de petites ampoules, sans éclair ; lumières fixes en mouvement réduit.
- Renne promeneur au sol essayé puis abandonné au profit du galop de l'attelage.
- Éléments animés, en budget complet : 75 en clair, 78 en sombre (36 flocons, 5 cristaux qui tournent, 16 calques de chenillard dont 4 pour la guirlande et 4 par sapin éclairé, 3 pour le traîneau, 15 pour les rennes, 3 groupes d'étoiles en sombre) ; sur petit écran ou machine modeste : 36 en clair, 39 en sombre (18 flocons, 3 cristaux, 12 calques de chenillard, 3 pour le traîneau, rennes figés, 3 groupes d'étoiles en sombre) ; aucun en mouvement réduit.

### Composant `HalloweenDecor`

Couche décorative, une scène en trois plans, en SVG et CSS, colorée uniquement par `var(--canop-palette-*)` et `color-mix`. Elle se pose derrière ses enfants, `aria-hidden` et transparente aux clics ; en `scope="viewport"` sans enfants, hors d'un provider qui gère déjà le décor, elle se pose derrière tout le contenu de la page, comme le repli ci-dessus. Le provider et `PageScaffold` la rendent déjà en saison : le composant ne sert directement que pour une scène bornée à une zone (`scope="container"`), par exemple une carte de connexion.

- **Au-dessus du contenu** : une sorcière sur son balai traverse tout l'écran toutes les 29 à 37 s, et les araignées descendent et remontent leur fil, accroché au moyeu de leur toile. Ce calque supérieur, `aria-hidden` et transparent aux clics, est en `theme.zIndex.tooltip + 1` ; en `scope="viewport"` il est rendu dans `document.body` pour passer aussi au-dessus des dialogues et des menus. En mouvement réduit, la sorcière n'est pas rendue et les araignées restent immobiles à mi-fil.
- **Fond** : ciel étoilé.
- **Milieu** : chauves-souris en vol chaotique (piqués, remontées, zigzags, loopings), fantômes qui errent dans le ciel, s'effacent ou font coucou depuis un bord, toiles d'araignée en coin (moyeu dans le coin, rayons extrêmes collés aux deux bords, spirales jusqu'aux bords) bercées par le vent avec leurs gouttes de rosée, collines et arbres tordus. Sous le point de rupture `sm`, la toile de gauche et son araignée sont masquées en CSS.
- **Sol** : cimetière et chat noir aux yeux qui clignent, avec un fantôme qui sort de derrière une pierre tombale ; des fantômes lumineux qui frôlent le sol ou sortent de la brume, devant les tombes et la brume.
- **Premier plan** : citrouilles, chaudron (en `medium`), feuilles mortes, lucioles et brume.

Le centre reste calme : l'animation se concentre sur les bords, le ciel et le sol.

```tsx
<HalloweenDecor density="medium">
  <LoginCard />
</HalloweenDecor>
```

- `density` : `"low"` (défaut) ou `"medium"` (essaim de chauves-souris, huit fantômes au lieu de cinq, chaudron, plus de feuilles et de lucioles). Le décor rendu par le provider est en `"medium"`.
- `scope` : `"container"` (défaut) borne le décor au composant, `"viewport"` le fixe à l'écran pendant le défilement.
- Sous `prefers-reduced-motion`, la scène reste visible dans une pose fixe : toiles, fantômes et chauves-souris à leur place ; la sorcière n'est pas rendue, pour ne jamais rester posée sur le texte. Aucune animation ne clignote plus de 3 fois par seconde ; les animations sont en pause quand l'onglet est masqué.
- Les animations ne touchent que `transform` et `opacity`.
- Le décor est derrière le contenu : un contenu à fond opaque le masque. Poser un décor `container` à l'intérieur de la zone qui laisse voir le fond.

## Mouvement réduit

Le thème embarque un reset global `@media (prefers-reduced-motion: reduce)` appliqué par `CssBaseline` : animations et transitions sont neutralisées et `scroll-behavior` repasse en `auto`. Côté JS, le hook `useReducedMotion()` permet de couper les animations pilotées par `motion` dans un composant.

## Focus : le survol, rien de plus

Aucun composant n'a de style de focus propre : pas d'anneau `outline`, pas de halo, pas d'ondulation MUI, pas de couleur de bordure ou de libellé au focus. Un clic, un toucher ou un focus posé par le code ne changent rien à l'écran.

- **Au clavier** (`:focus-visible` / `.Mui-focusVisible`), un composant prend exactement son style de survol. Sans survol, il ne change pas.
- **Champs texte** : aucun changement en cours de saisie, le curseur suffit. Un champ texte correspond à `:focus-visible` même au clic, il n'a donc pas d'équivalent clavier. Le `Select` prend sa bordure de survol au clavier.
- **Thème** : `disableFocusRipple` par défaut sur `Button`, `IconButton`, `Checkbox`, `Radio`, `Switch`, `Fab`, `ToggleButton` et `Tab`, qui prennent à la place leur survol MUI au clavier, couleur par couleur : fond, et ombre du `Button` `contained` (`Tab` n'a pas de survol). `Checkbox` et `Radio` suivent MUI : rien quand `disableRipple`. `palette.action.focus` et `focusOpacity` valent `hover` et `hoverOpacity`, pour que les états `focusVisible` natifs de MUI (`MenuItem`, `Chip`, options d'`Autocomplete`…) se rendent comme le survol.
- **Effet de pression** : l'onde MUI d'un `ButtonBase` est découpée par la variable `--canop-squircle-clip` posée sur le bouton lui-même (par `squircleSurface`), jamais héritée d'un parent ; sans variable, elle garde le `border-radius` MUI. Les `IconButton`, dont l'onde part du centre, l'agrandissent pour remplir les coins. Un élément cliquable maison prend donc la bonne forme avec `squircleSurface`, ou avec `squircleClip` qui découpe déjà toute la racine.
- **Élément maison d'un portail** : mêmes outils que la librairie.

```tsx
import { hoverOrKeyboardFocus, withoutFocusRing } from "@canop/ui";

const tileSx = {
  ...withoutFocusRing,
  [hoverOrKeyboardFocus()]: { backgroundColor: "var(--canop-palette-action-hover)" },
};
```

`hoverOrKeyboardFocus(suffixe)` accepte un suffixe de sélecteur (`":not([aria-checked='true'])"`, `" .CanopCard-arrow"`), `keyboardFocus(suffixe)` vise le seul focus clavier. Vérification visuelle : vitrine, `#/docs/focus`, clic puis Tab.

## Surcharge sans rebuild (white-label)

Surcharger quelques variables dans une feuille de style du portail suffit à changer le rendu, sans recompiler ni la lib ni le portail :

```css
html:root {
  --canop-palette-primary-main: #7c3aed;
  --canop-palette-background-default: #121212;
  --canop-palette-text-primary: #e6e6e6;
}
```

Le sélecteur `html:root` est volontairement plus spécifique que le `:root` émis au runtime par MUI : la surcharge l'emporte quel que soit l'ordre d'injection des feuilles de style, qui n'est pas garanti puisque MUI insère les siennes dynamiquement.

Tous les composants consommant le thème (boutons, champs, surfaces…) reflètent immédiatement les nouvelles valeurs, car MUI référence `var(--canop-…)` dans les styles émis.

Variables disponibles : ouvrir les DevTools sur `:root` — toutes les variables générées portent le préfixe `--canop-`.

## Réserves de la coque

La coque (`Navbar`, donc `PageScaffold`) pose deux variables sur la zone de contenu pour signaler l'espace pris par ses éléments flottants. Elles valent `0rem` quand rien n'est réservé.

| Variable | Posée par | Réserve |
| --- | --- | --- |
| `--canop-page-top-right-inset` | utilitaires flottants du coin haut droit (réglages en mobile, langue en tablette et bureau, `actionsPlacement="floating"`) | la largeur à laisser libre à droite d'un élément en haut de page |
| `--canop-page-bottom-inset` | barre de navigation mobile flottante (`0rem` avec `hideMobileNavigation`) | la hauteur que traverse le fond et au-dessus de laquelle `PageContent` garde son dernier élément |

Ne pas lire ces variables à la main : passer par les helpers publics.

```tsx
import { avoidPageTopRight, reservePageTopRight, resetPageInsets } from "@canop/ui";

const barSx = { paddingRight: avoidPageTopRight("1.5rem") };
const floatingToolSx = reservePageTopRight("3rem");
const fakeScreenSx = resetPageInsets();
```

- `avoidPageTopRight(gouttière)` rend `max(gouttière, réserve)` : la gouttière habituelle, élargie seulement quand un utilitaire flottant occupe le coin.
- `reservePageTopRight(espace)` déclare un utilitaire flottant maison, que `PageHeader` et tout élément passé par `avoidPageTopRight` évitent ensuite.
- `resetPageInsets()` remet les deux réserves à zéro dans un sous-arbre, par exemple un faux écran de démonstration imbriqué dans une page qui a les siennes.

Sur mobile (sous `sm`), la coque n'a plus de bandeau : l'en-tête léger de `PageScaffold` (nom de l'app, pastilles `headerInfo`) et le bouton des réglages, tuile squircle aux couleurs de la barre, partagent la même ligne en haut, à 1,25rem des bords ; la barre de navigation flotte à 1,25rem du bas et des côtés, en squircle `--canop-radius-xl`, ses onglets en squircle `--canop-radius-lg` (rétabli en 2.6.3).

Décision du 2026-12-17 : en-tête mobile allégé sur le modèle de la maquette Roadeo, appliqué par défaut à toutes les apps (#393).

## Vitrine

Les tokens sont documentés visuellement dans la vitrine CanopUI, page Theming (`npm run vitrine`, puis #/docs/theming).
