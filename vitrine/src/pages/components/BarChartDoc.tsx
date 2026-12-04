import Box from "@mui/material/Box";
import { BarChart, type CanopBarChartBar } from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";

const importCode = `import { BarChart } from "@canop/ui";`;

const HOURLY_COUNTS = [3, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 3, 6, 9, 18, 13, 2];

const hourBars: CanopBarChartBar[] = HOURLY_COUNTS.map((value, hour) => ({
  id: `hour-${hour}`,
  label: `${hour} h`,
  value,
  ariaLabel: `${hour} h : ${value} bière${value > 1 ? "s" : ""}`,
}));

const weekdayBars: CanopBarChartBar[] = [
  { id: "monday", label: "L", value: 14, ariaLabel: "Lundi : 14" },
  { id: "tuesday", label: "M", value: 17, ariaLabel: "Mardi : 17" },
  { id: "wednesday", label: "M", value: 15, ariaLabel: "Mercredi : 15" },
  { id: "thursday", label: "J", value: 4, ariaLabel: "Jeudi : 4" },
  { id: "friday", label: "V", value: 9, ariaLabel: "Vendredi : 9" },
  { id: "saturday", label: "S", value: 15, ariaLabel: "Samedi : 15" },
  { id: "sunday", label: "D", value: 15, ariaLabel: "Dimanche : 15" },
];

const monthlyBars: CanopBarChartBar[] = [
  { label: "Janv.", value: 1840 },
  { label: "Févr.", value: 2210 },
  { label: "Mars", value: 1975 },
  { label: "Avr.", value: 2630 },
  { label: "Mai", value: 2480 },
  { label: "Juin", value: 3120 },
];

const formatEuros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
}).format;

const hoursCode = `const bars = counts.map((value, hour) => ({
  id: \`hour-\${hour}\`,
  label: \`\${hour} h\`,
  value,
  ariaLabel: \`\${hour} h : \${value} bières\`,
}));

<BarChart bars={bars} tickEvery={3} color="accent" ariaLabel="Consommation par heure" />`;

const weekdaysCode = `<BarChart
  bars={[
    { id: "monday", label: "L", value: 14, ariaLabel: "Lundi : 14" },
    { id: "tuesday", label: "M", value: 17, ariaLabel: "Mardi : 17" },
    …
  ]}
  color="accent"
  ariaLabel="Consommation par jour de la semaine"
/>`;

const formatCode = `const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
}).format;

<BarChart bars={months} formatValue={euros} height="12rem" ariaLabel="Recettes mensuelles" />
<BarChart bars={months} highlightMax={false} animated={false} ariaLabel="Recettes, sans pic" />`;

const narrowFrameSx = {
  width: "100%",
  maxWidth: "20rem",
  marginInline: "auto",
} as const;

const fr = {
  intro:
    "Graphique à barres pour une série courte : heures de la journée, jours de la semaine, mois. La barre maximale est mise en avant et affiche sa valeur ; les autres la révèlent au survol, au focus clavier ou au toucher. Les barres montent en cascade sur un ressort, sauf préférence de mouvement réduit. Le tracé prend la largeur de son parent : il est prévu pour un parent à largeur définie (bloc, flex ou grille étirés). Une largeur minimale l'empêche seulement de s'écraser dans un parent à largeur intrinsèque (fit-content, inline-block, colonne de grille auto, cellule de tableau, Stack en ligne sans flex). Il s'appuie sur les requêtes de conteneur (unités cqw) : Chrome 105, Safari 16, Firefox 110 et suivants.",
  sections: {
    hours: "Série longue",
    weekdays: "Libellés courts",
    format: "Format et options",
    api: "API",
  },
  demos: {
    hoursTitle: "24 barres et tickEvery",
    hoursDescription:
      "tickEvery n'affiche qu'un libellé d'axe sur trois ; les barres gardent toutes leur colonne. À 20rem de large (320 px), les 24 barres tiennent : l'écart entre barres se resserre jusqu'à 0,125rem.",
    weekdaysTitle: "Un ariaLabel par barre",
    weekdaysDescription:
      "Le libellé d'axe peut être ambigu (M pour mardi et mercredi) : ariaLabel donne le texte lu pour chaque barre. Le graphique est un groupe nommé contenant une liste ; Tab entre dans la liste, les flèches, Début et Fin passent d'une barre à l'autre et révèlent sa valeur.",
    formatTitle: "formatValue, height, highlightMax, animated",
    formatDescription:
      "formatValue formate la valeur affichée et lue (par défaut, le nombre dans la langue courante). height fixe la hauteur du tracé. highlightMax={false} traite toutes les barres à égalité, animated={false} coupe la montée.",
  },
  props: {
    bars: "Barres à tracer, dans l'ordre : label (libellé d'axe), value, id optionnel (clé stable) et ariaLabel optionnel (texte lu, « label : valeur » par défaut).",
    ariaLabel: "Nom du graphique, annoncé avec le groupe.",
    tickEvery: "Affiche le libellé d'axe d'une barre sur n, en partant de la première.",
    formatValue: "Formatage de la valeur affichée au-dessus d'une barre et lue par défaut.",
    color: "Couleur du thème des barres : dégradé clair au repos, plein pour la barre maximale.",
    height: "Hauteur du tracé, libellés d'axe exclus.",
    highlightMax:
      "Met en avant la barre maximale (couleur pleine, halo, valeur toujours visible). La première l'emporte en cas d'égalité ; aucune si toutes valent zéro.",
    animated: "Montée des barres en cascade (coupée en mouvement réduit).",
  },
};

const en: typeof fr = {
  intro:
    "A bar chart for a short series: hours of the day, days of the week, months. The highest bar stands out and shows its value; the others reveal it on hover, keyboard focus or touch. Bars rise in a cascade on a spring, unless reduced motion is preferred. The plot takes the width of its parent: it is meant for a parent with a definite width (stretched block, flex or grid). A minimum width only keeps it from collapsing in a parent sized to its content (fit-content, inline-block, auto grid column, table cell, row Stack without flex). It relies on container queries (cqw units): Chrome 105, Safari 16, Firefox 110 and later.",
  sections: {
    hours: "Long series",
    weekdays: "Short labels",
    format: "Format and options",
    api: "API",
  },
  demos: {
    hoursTitle: "24 bars and tickEvery",
    hoursDescription:
      "tickEvery only shows one axis label out of three; every bar keeps its column. At 20rem wide (320 px), the 24 bars fit: the gap between bars narrows down to 0.125rem.",
    weekdaysTitle: "One ariaLabel per bar",
    weekdaysDescription:
      "The axis label can be ambiguous (T for Tuesday and Thursday): ariaLabel gives the text read for each bar. The chart is a named group holding a list; Tab enters the list, the arrow keys, Home and End move from bar to bar and reveal its value.",
    formatTitle: "formatValue, height, highlightMax, animated",
    formatDescription:
      "formatValue formats the value shown and read (by default, the number in the current locale). height sets the plot height. highlightMax={false} treats every bar alike, animated={false} turns the rise off.",
  },
  props: {
    bars: "Bars to draw, in order: label (axis label), value, optional id (stable key) and optional ariaLabel (text read, “label : value” by default).",
    ariaLabel: "Name of the chart, announced with the group.",
    tickEvery: "Shows the axis label of one bar out of n, starting from the first.",
    formatValue: "Formatting of the value shown above a bar and read by default.",
    color: "Theme colour of the bars: light gradient at rest, solid for the highest bar.",
    height: "Height of the plot, axis labels excluded.",
    highlightMax:
      "Highlights the highest bar (solid colour, glow, value always visible). The first one wins a tie; none when all are zero.",
    animated: "Cascading rise of the bars (turned off under reduced motion).",
  },
};

const texts = { fr, en };

export default function BarChartDoc() {
  const t = texts[useDocLocale()];

  const propRows: PropRow[] = [
    { name: "bars", type: "CanopBarChartBar[]", required: true, description: t.props.bars },
    { name: "ariaLabel", type: "string", required: true, description: t.props.ariaLabel },
    { name: "tickEvery", type: "number", defaultValue: "1", description: t.props.tickEvery },
    { name: "formatValue", type: "(value: number) => string", description: t.props.formatValue },
    {
      name: "color",
      type: '"primary" | "secondary" | "accent" | "error" | "warning" | "info" | "success"',
      defaultValue: '"primary"',
      description: t.props.color,
    },
    { name: "height", type: "string", defaultValue: '"9rem"', description: t.props.height },
    {
      name: "highlightMax",
      type: "boolean",
      defaultValue: "true",
      description: t.props.highlightMax,
    },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.animated },
  ];

  return (
    <DocPage title="BarChart" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.hours}>
        <DemoCard
          title={t.demos.hoursTitle}
          description={t.demos.hoursDescription}
          code={hoursCode}
          align="stretch"
        >
          <BarChart
            bars={hourBars}
            tickEvery={3}
            color="accent"
            ariaLabel="Consommation par heure"
          />
          <Box sx={narrowFrameSx}>
            <BarChart
              bars={hourBars}
              tickEvery={6}
              color="accent"
              ariaLabel="Consommation par heure, conteneur étroit"
            />
          </Box>
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.weekdays}>
        <DemoCard
          title={t.demos.weekdaysTitle}
          description={t.demos.weekdaysDescription}
          code={weekdaysCode}
          align="stretch"
        >
          <BarChart
            bars={weekdayBars}
            color="accent"
            ariaLabel="Consommation par jour de la semaine"
          />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.format}>
        <DemoCard
          title={t.demos.formatTitle}
          description={t.demos.formatDescription}
          code={formatCode}
          align="stretch"
        >
          <BarChart
            bars={monthlyBars}
            formatValue={formatEuros}
            height="12rem"
            ariaLabel="Recettes mensuelles"
          />
          <BarChart
            bars={monthlyBars}
            highlightMax={false}
            animated={false}
            ariaLabel="Recettes, sans pic"
          />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.api}>
        <PropsTable rows={propRows} />
      </DocSection>
    </DocPage>
  );
}
