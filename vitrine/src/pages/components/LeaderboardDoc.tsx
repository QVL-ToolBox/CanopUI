import { useState } from "react";
import {
  Button,
  LeaderboardList,
  LeaderboardRow,
  Podium,
  Stack,
  type CanopLeaderboardEntry,
} from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";

const importCode = `import { LeaderboardList, LeaderboardRow, Podium } from "@canop/ui";`;

const PODIUM: CanopLeaderboardEntry[] = [
  { rank: 2, pseudo: "Inès", xp: 2140, current: true },
  { rank: 1, pseudo: "Camille", xp: 2875 },
  { rank: 3, pseudo: "Hugo", xp: 1990 },
];

const ROWS: CanopLeaderboardEntry[] = [
  { rank: 4, pseudo: "Léa", xp: 1730 },
  { rank: 5, pseudo: "Noah", xp: 1615 },
  { rank: 6, pseudo: "Zoé", xp: 1480, current: true },
  { rank: 7, pseudo: "Maximilien-Alexandre du Plessis", xp: 1205 },
  { rank: 8, pseudo: "Gabriel", xp: 990 },
];

const LOADING_ROWS = ["first", "second", "third", "fourth"];

const podiumCode = `<Podium
  entries={[
    { rank: 1, pseudo: "Camille", xp: 2875 },
    { rank: 2, pseudo: "Inès", xp: 2140, current: true },
    { rank: 3, pseudo: "Hugo", xp: 1990 },
  ]}
/>`;

const rowsCode = `<LeaderboardList>
  {entries.map((entry) => (
    <LeaderboardRow
      key={entry.pseudo}
      rank={entry.rank}
      pseudo={entry.pseudo}
      xp={entry.xp}
      current={entry.pseudo === me}
    />
  ))}
</LeaderboardList>`;

const loadingCode = `<Podium entries={[]} loading />
<LeaderboardList busy>
  <LeaderboardRow loading />
  <LeaderboardRow loading />
  <LeaderboardRow loading />
</LeaderboardList>`;

function PodiumReplay({ replayLabel }: { replayLabel: string }) {
  const [round, setRound] = useState(0);

  return (
    <Stack gap="md" alignItems="stretch">
      <Podium key={round} entries={PODIUM} />
      <Stack direction="row" gap="sm">
        <Button size="small" variant="secondary" onClick={() => setRound((value) => value + 1)}>
          {replayLabel}
        </Button>
      </Stack>
    </Stack>
  );
}

function RowsDemo({ replayLabel }: { replayLabel: string }) {
  const [round, setRound] = useState(0);

  return (
    <Stack gap="md" alignItems="stretch">
      <LeaderboardList key={round}>
        {ROWS.map((entry) => (
          <LeaderboardRow
            key={entry.pseudo}
            rank={entry.rank}
            pseudo={entry.pseudo}
            xp={entry.xp}
            current={entry.current}
          />
        ))}
      </LeaderboardList>
      <Stack direction="row" gap="sm">
        <Button size="small" variant="secondary" onClick={() => setRound((value) => value + 1)}>
          {replayLabel}
        </Button>
      </Stack>
    </Stack>
  );
}

function LoadingDemo({ labels }: { labels: { load: string; reset: string } }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="md" alignItems="stretch">
      <Podium entries={loaded ? PODIUM : []} loading={!loaded} />
      <LeaderboardList busy={!loaded}>
        {loaded
          ? ROWS.slice(0, LOADING_ROWS.length).map((entry) => (
              <LeaderboardRow
                key={entry.pseudo}
                rank={entry.rank}
                pseudo={entry.pseudo}
                xp={entry.xp}
                current={entry.current}
              />
            ))
          : LOADING_ROWS.map((slot) => <LeaderboardRow key={slot} loading />)}
      </LeaderboardList>
      <Stack direction="row" gap="sm">
        <Button size="small" variant="secondary" onClick={() => setLoaded((value) => !value)}>
          {loaded ? labels.reset : labels.load}
        </Button>
      </Stack>
    </Stack>
  );
}

const fr = {
  intro:
    "Le classement d'une partie : un podium pour les trois premiers et une ligne par joueur pour la suite. Seuls le rang, le pseudo et l'XP sont affichés, et la pastille d'initiales est calculée sur place à partir du pseudo : aucune image distante, aucune autre donnée du joueur. Le joueur connecté est mis en avant par un liseré, une teinte et l'étiquette « Vous », que les messages de CanopI18nProvider permettent de remplacer (clé canop.leaderboard.you).",
  sections: {
    podium: "Le podium",
    rows: "Les lignes",
    loading: "Le chargement",
    api: "API",
  },
  demos: {
    podiumTitle: "Les trois premiers, mis en scène",
    podiumDescription:
      "Le premier est au centre et plus haut, le deuxième à gauche, le troisième à droite. Les marches montent sur un ressort, du troisième au premier, puis chaque joueur se pose sur la sienne. Pour un lecteur d'écran, c'est une liste ordonnée dans l'ordre du classement, quel que soit l'ordre visuel des colonnes. Les entrées peuvent arriver dans n'importe quel ordre : le podium les trie par rang et n'en garde que trois.",
    rowsTitle: "Une ligne par joueur",
    rowsDescription:
      "Le rang est écrit comme on le lit (« 4e », « 4th »), l'XP est formatée selon la langue, et un pseudo trop long est coupé par des points de suspension. Les lignes entrent en cascade dans une LeaderboardList, qui porte la liste ordonnée ; chaque ligne garde son vrai rang, même quand la liste saute du 8e au 57e.",
    loadingTitle: "Avant les données",
    loadingDescription:
      "Le podium et les lignes ont chacun leur squelette, à la forme exacte du rendu final, pour que rien ne saute à l'arrivée des données. Les squelettes sont masqués des lecteurs d'écran, et la liste annonce son chargement.",
    replay: "Rejouer l'entrée",
    load: "Charger le classement",
    reset: "Revenir au chargement",
  },
  props: {
    rank: "Rang du joueur dans le classement. Lu en ordinal selon la langue et porté par la liste ordonnée.",
    pseudo: "Pseudo affiché, source des initiales de la pastille.",
    xp: "Points d'expérience, formatés selon la langue.",
    current:
      "Met la ligne en avant comme celle du joueur connecté : liseré, teinte et étiquette « Vous ».",
    loading: "Affiche le squelette de la ligne. Exclut rank, pseudo, xp et current.",
    listAriaLabel: "Nom accessible de la liste. « Classement » par défaut.",
    busy: "Annonce que la liste est en cours de chargement.",
    listAnimated: "Fait entrer les lignes en cascade. Coupé en mouvement réduit.",
    children: "Les LeaderboardRow du classement.",
    entries:
      "Les entrées du classement, dans n'importe quel ordre : le podium garde les trois premières, triées par rang. Sans entrée et hors chargement, rien n'est rendu.",
    podiumLoading: "Affiche le squelette du podium à la place des joueurs.",
    podiumAnimated: "Fait monter les marches puis poser les joueurs. Coupé en mouvement réduit.",
    podiumAriaLabel: "Nom accessible du podium. « Podium » par défaut.",
  },
};

const en: typeof fr = {
  intro:
    "A game's leaderboard: a podium for the top three and one row per player for the rest. Only the rank, the username and the XP are shown, and the initials disc is computed locally from the username: no remote image, no other player data. The signed-in player stands out with a ring, a tint and the “You” tag, which the messages of CanopI18nProvider can replace (key canop.leaderboard.you).",
  sections: {
    podium: "The podium",
    rows: "The rows",
    loading: "Loading",
    api: "API",
  },
  demos: {
    podiumTitle: "The top three, staged",
    podiumDescription:
      "First place stands in the middle and higher, second on the left, third on the right. The steps rise on a spring, from third to first, then each player lands on theirs. For a screen reader it is an ordered list in ranking order, whatever the visual order of the columns. Entries may arrive in any order: the podium sorts them by rank and keeps three.",
    rowsTitle: "One row per player",
    rowsDescription:
      "The rank is written the way it is read (“4th”, “4e”), XP is formatted for the language, and a username that is too long ends with an ellipsis. Rows enter in cascade inside a LeaderboardList, which carries the ordered list; each row keeps its real rank, even when the list jumps from 8th to 57th.",
    loadingTitle: "Before the data",
    loadingDescription:
      "The podium and the rows each have their skeleton, shaped exactly like the final render, so nothing jumps when the data arrives. Skeletons are hidden from screen readers, and the list announces that it is loading.",
    replay: "Replay the entrance",
    load: "Load the leaderboard",
    reset: "Back to loading",
  },
  props: {
    rank: "Player's rank in the leaderboard. Read as an ordinal for the language and carried by the ordered list.",
    pseudo: "Displayed username, source of the disc initials.",
    xp: "Experience points, formatted for the language.",
    current: "Highlights the row as the signed-in player's: ring, tint and the “You” tag.",
    loading: "Shows the row skeleton. Excludes rank, pseudo, xp and current.",
    listAriaLabel: "Accessible name of the list. “Leaderboard” by default.",
    busy: "Announces that the list is loading.",
    listAnimated: "Brings the rows in with a cascade. Off under reduced motion.",
    children: "The LeaderboardRow items of the leaderboard.",
    entries:
      "The leaderboard entries, in any order: the podium keeps the first three, sorted by rank. With no entry and not loading, nothing is rendered.",
    podiumLoading: "Shows the podium skeleton instead of the players.",
    podiumAnimated: "Raises the steps then lands the players. Off under reduced motion.",
    podiumAriaLabel: "Accessible name of the podium. “Podium” by default.",
  },
};

const texts = { fr, en };

export default function LeaderboardDoc() {
  const t = texts[useDocLocale()];

  const entryType = "{ rank: number; pseudo: string; xp: number; current?: boolean }";

  const rowRows: PropRow[] = [
    { name: "rank", type: "number", required: true, description: t.props.rank },
    { name: "pseudo", type: "string", required: true, description: t.props.pseudo },
    { name: "xp", type: "number", required: true, description: t.props.xp },
    { name: "current", type: "boolean", defaultValue: "false", description: t.props.current },
    { name: "loading", type: "boolean", defaultValue: "false", description: t.props.loading },
  ];

  const listRows: PropRow[] = [
    { name: "ariaLabel", type: "string", description: t.props.listAriaLabel },
    { name: "busy", type: "boolean", defaultValue: "false", description: t.props.busy },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.listAnimated },
    { name: "children", type: "ReactNode", required: true, description: t.props.children },
  ];

  const podiumRows: PropRow[] = [
    {
      name: "entries",
      type: `readonly ${entryType}[]`,
      required: true,
      description: t.props.entries,
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: t.props.podiumLoading,
    },
    {
      name: "animated",
      type: "boolean",
      defaultValue: "true",
      description: t.props.podiumAnimated,
    },
    { name: "ariaLabel", type: "string", description: t.props.podiumAriaLabel },
  ];

  return (
    <DocPage title="Leaderboard" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.podium}>
        <DemoCard
          title={t.demos.podiumTitle}
          description={t.demos.podiumDescription}
          code={podiumCode}
          align="stretch"
        >
          <PodiumReplay replayLabel={t.demos.replay} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.rows}>
        <DemoCard
          title={t.demos.rowsTitle}
          description={t.demos.rowsDescription}
          code={rowsCode}
          align="stretch"
        >
          <RowsDemo replayLabel={t.demos.replay} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.loading}>
        <DemoCard
          title={t.demos.loadingTitle}
          description={t.demos.loadingDescription}
          code={loadingCode}
          align="stretch"
        >
          <LoadingDemo labels={{ load: t.demos.load, reset: t.demos.reset }} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.api}>
        <PropsTable title="<Podium />" rows={podiumRows} />
        <PropsTable title="<LeaderboardList />" rows={listRows} />
        <PropsTable title="<LeaderboardRow />" rows={rowRows} />
      </DocSection>
    </DocPage>
  );
}
