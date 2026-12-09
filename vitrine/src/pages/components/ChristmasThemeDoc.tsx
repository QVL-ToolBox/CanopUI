import { Feedback } from "@canop/ui";
import { CodeBlock } from "../../kit/CodeBlock";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { useDocLocale } from "../../i18n/useDocLocale";
import { PaletteSwatches } from "../getting-started/PaletteSwatches";
import { SeasonChoiceControl } from "../../season/SeasonChoiceControl";
import { ChaseSpeedTuning } from "./christmas/ChaseSpeedTuning";

const seasonCode = `<CanopThemeProvider>
  <App />
</CanopThemeProvider>

<CanopThemeProvider season="christmas">
  <App />
</CanopThemeProvider>

<CanopThemeProvider seasonalDecor={false}>
  <App />
</CanopThemeProvider>`;

const fr = {
  title: "Thème de Noël",
  intro:
    "Une saison calme et lumineuse, du 15 décembre au 15 janvier inclus. Sous le contenu, la neige tombe sur trois plans de profondeur en se balançant doucement, une fine ligne de congères et de petits bosquets de sapins enneigés, les plus grands piqués de petites lumières qui défilent au même rythme, bordent le bas de l'écran avec un bonhomme de neige dans le bosquet de droite. En sombre, un ciel étoilé discret. La guirlande du haut et le traîneau du père Noël passent au premier plan, devant le contenu et les dialogues : une guirlande lumineuse court en festons le long du haut de l'écran, ses couleurs défilant de gauche à droite d'ampoule en ampoule, et environ une fois par minute, devant elle, le traîneau traverse le haut de l'écran en arc sans s'arrêter, tiré par trois rennes qui bondissent dans les airs, genoux pliés. Le reste du temps, le centre de la page reste calme. Tout est en SVG et CSS, coloré par les variables du thème, ignoré des lecteurs d'écran et transparent aux clics.",
  sections: {
    season: "Voir le thème",
    usage: "Activation saisonnière",
  },
  seasonChoice: {
    label: "Saison de la vitrine",
    options: { auto: "Calendrier", halloween: "Halloween", christmas: "Noël", off: "Aucune" },
  },
  tuning: {
    title: "Réglage",
    description:
      "Outil de réglage de la vitrine : choisissez Noël puis déplacez le curseur en regardant la guirlande du haut. Le réglage vaut pour cette page seulement et n'est pas conservé.",
    labels: {
      slider: "Vitesse de défilement des guirlandes",
      reset: "Réinitialiser",
      tooFast:
        "Plus rapide que la valeur retenue ; un défilement rapide peut gêner certaines personnes.",
      describe: (step: string, rate: string) => `${step} s par pas (${rate} changements/s)`,
    },
  },
  seasonDescription:
    'Choisir Noël passe season="christmas" au CanopThemeProvider de toute la vitrine : la palette suit sur toutes les pages, et le décor apparaît derrière celle-ci. Le bouton de saison de la barre fait le même chemin : aucune saison, Halloween, Noël, puis plus rien.',
  palettesDescription:
    "Neige fraîche en clair, nuit d'hiver en sombre. success, warning, error et info gardent les valeurs CanopUI ; les titres ne prennent pas de lueur.",
  lightTitle: "Clair, neige fraîche",
  darkTitle: "Sombre, nuit d'hiver",
  usageDescription:
    'Aucun code dans les portails : sans prop season, CanopThemeProvider applique la saison christmas du 15 décembre au 15 janvier inclus, en heure locale, chaque année, et pose le décor dans PageScaffold, au-dessus de son fond et sous le contenu, ou derrière toute la page sans PageScaffold ; la guirlande du haut et le traîneau passent au premier plan, dans un calque posé une seule fois par le provider. season="christmas" force la saison, season={null} coupe palette et décor, seasonalDecor={false} garde la palette sans le décor.',
  a11y: "Sous prefers-reduced-motion, la scène reste visible dans une pose fixe : neige figée, pas de traîneau, lumières allumées et fixes. Rien ne clignote : les couleurs glissent d'une ampoule à la suivante par un fondu enchaîné, un pas toutes les 0,30 s avec un fondu de 0,15 s (cycle de 1,2 s, environ 3,3 changements par seconde) sur de petites ampoules, jamais en éclair plein écran, et les animations se mettent en pause quand l'onglet est masqué. Sur petit écran ou machine modeste, la neige et les lumières sont deux fois moins denses, la guirlande et les lumières des sapins gardent leur défilement et les rennes du traîneau ne bondissent plus ; sur mobile, la guirlande est un peu plus grande qu'en bureau, et le sol se pose au-dessus de la barre de navigation, avec le bonhomme de neige à côté du grand sapin de droite.",
};

const en: typeof fr = {
  title: "Christmas theme",
  intro:
    "A calm, bright season, from 15 December to 15 January inclusive. Under the content, snow falls on three depth planes with a gentle sway, a thin line of snowdrifts and small groves of snowy fir trees, the tallest dotted with small lights chasing at the same pace, line the bottom of the screen with a snowman in the right-hand grove. In dark mode, a discreet starry sky. The top string of lights and Santa's sleigh come to the foreground, in front of the content and the dialogs: a string of lights runs in festoons along the top of the screen, its colors chasing from left to right from bulb to bulb, and about once a minute, in front of it, the sleigh arcs across the top of the screen without stopping, drawn by three reindeer bounding through the air, knees bending. The rest of the time, the centre of the page stays calm. Everything is SVG and CSS, colored by the theme variables, hidden from screen readers and transparent to clicks.",
  sections: {
    season: "See the theme",
    usage: "Seasonal activation",
  },
  seasonChoice: {
    label: "Showcase season",
    options: { auto: "Calendar", halloween: "Halloween", christmas: "Christmas", off: "None" },
  },
  tuning: {
    title: "Tuning",
    description:
      "A showcase tuning tool: pick Christmas, then move the slider while watching the string of lights at the top. The setting applies to this page only and is not kept.",
    labels: {
      slider: "String of lights chase speed",
      reset: "Reset",
      tooFast: "Faster than the chosen value; a fast chase may bother some people.",
      describe: (step: string, rate: string) => `${step} s per step (${rate} changes/s)`,
    },
  },
  seasonDescription:
    'Choosing Christmas passes season="christmas" to the CanopThemeProvider of the whole showcase: the palette follows on every page, and the decor shows behind this one. The season button in the bar takes the same path: no season, Halloween, Christmas, then nothing.',
  palettesDescription:
    "Fresh snow in light mode, winter night in dark mode. success, warning, error and info keep the CanopUI values; headings take no glow.",
  lightTitle: "Light, fresh snow",
  darkTitle: "Dark, winter night",
  usageDescription:
    'No code in the portals: without a season prop, CanopThemeProvider applies the christmas season from 15 December to 15 January inclusive, in local time, every year, and lays the decor inside PageScaffold, above its background and under the content, or behind the whole page without PageScaffold; the top string of lights and the sleigh come to the foreground, in a layer laid once by the provider. season="christmas" forces the season, season={null} turns off palette and decor, seasonalDecor={false} keeps the palette without the decor.',
  a11y: "Under prefers-reduced-motion, the scene stays visible in a still pose: frozen snow, no sleigh, lights on and still. Nothing flashes: the colors glide from one bulb to the next through a cross-fade, one step every 0.30 s with a 0.15 s fade (1.2 s cycle, about 3.3 changes per second) on small bulbs, never as a full-screen flash, and animations pause while the tab is hidden. On a small screen or a modest device, the snow and the lights are half as dense, the string of lights and the fir tree lights keep chasing, and the sleigh's reindeer stop bounding; on mobile, the string of lights is slightly larger than on desktop, and the ground sits above the navigation bar, with the snowman next to the tall right-hand fir tree.",
};

const texts = { fr, en };

export default function ChristmasThemeDoc() {
  const locale = useDocLocale();
  const t = texts[locale];

  return (
    <DocPage title={t.title} intro={t.intro}>
      <DocSection title={t.sections.season} description={t.seasonDescription}>
        <SeasonChoiceControl ariaLabel={t.seasonChoice.label} labels={t.seasonChoice.options} />
        <Feedback severity="info">{t.a11y}</Feedback>
      </DocSection>
      <DocSection title={t.tuning.title} description={t.tuning.description}>
        <ChaseSpeedTuning locale={locale} labels={t.tuning.labels} />
      </DocSection>
      <DocSection title={t.lightTitle} description={t.palettesDescription}>
        <PaletteSwatches source="christmas" />
      </DocSection>
      <DocSection title={t.darkTitle}>
        <PaletteSwatches source="christmasDark" />
      </DocSection>
      <DocSection title={t.sections.usage} description={t.usageDescription}>
        <CodeBlock code={seasonCode} />
      </DocSection>
    </DocPage>
  );
}
