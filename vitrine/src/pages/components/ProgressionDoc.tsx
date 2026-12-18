import { useState } from "react";
import {
  Button,
  LessonPath,
  SessionSummary,
  Stack,
  Text,
  XpBar,
  type CanopLessonPathLesson,
  type CanopLessonStatus,
} from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";

const importCode = `import { XpBar, SessionSummary, LessonPath } from "@canop/ui";`;

const xpBarCode = `<XpBar variant="session" value={question} max={10} />
<XpBar value={xp} max={200} label="Niveau 3" />`;

const summaryCode = `<SessionSummary
  correct={8}
  total={10}
  xp={120}
  streak={5}
  onContinue={continuer}
  onReviewMistakes={revoirLesErreurs}
/>

<SessionSummary variant="daily" correct={10} total={10} xp={240} streak={6} onContinue={continuer} />`;

const pathCode = `<LessonPath
  lessons={[
    { id: "priorites", title: "Priorités", status: "done", sign: "diamond" },
    { id: "intersections", title: "Intersections", status: "current", sign: "triangle" },
    { id: "stop", title: "Arrêt et stop", status: "locked", sign: "octagon" },
  ]}
  onSelect={(lesson) => navigate(\`/lecons/\${lesson.id}\`)}
/>`;

const SESSION_LENGTH = 10;
const XP_MAX = 200;

const LESSON_TITLES = {
  fr: [
    "Priorités",
    "Intersections",
    "Arrêt et stop",
    "Obligations",
    "Dépassements",
    "Stationnement",
    "Autoroute",
    "Nuit et météo",
  ],
  en: [
    "Right of way",
    "Junctions",
    "Stopping",
    "Mandatory signs",
    "Overtaking",
    "Parking",
    "Motorway",
    "Night and weather",
  ],
};

function statusAt(index: number, reached: number): CanopLessonStatus {
  if (index < reached) return "done";
  if (index === reached) return "current";
  return "locked";
}

function SessionDemo({ labels }: { labels: { next: string; restart: string } }) {
  const [question, setQuestion] = useState(1);

  return (
    <Stack gap="md" alignItems="stretch">
      <XpBar variant="session" value={question} max={SESSION_LENGTH} />
      <Stack direction="row" gap="sm" wrap>
        <Button
          size="small"
          disabled={question >= SESSION_LENGTH}
          onClick={() => setQuestion((value) => value + 1)}
        >
          {labels.next}
        </Button>
        <Button size="small" variant="secondary" onClick={() => setQuestion(1)}>
          {labels.restart}
        </Button>
      </Stack>
    </Stack>
  );
}

function XpDemo({
  labels,
}: {
  labels: { level: string; small: string; big: string; reset: string };
}) {
  const [xp, setXp] = useState(40);

  return (
    <Stack gap="md" alignItems="stretch">
      <XpBar value={xp} max={XP_MAX} label={labels.level} />
      <Stack direction="row" gap="sm" wrap>
        <Button size="small" onClick={() => setXp((value) => Math.min(XP_MAX, value + 20))}>
          {labels.small}
        </Button>
        <Button
          size="small"
          variant="accent"
          onClick={() => setXp((value) => Math.min(XP_MAX, value + 50))}
        >
          {labels.big}
        </Button>
        <Button size="small" variant="secondary" onClick={() => setXp(0)}>
          {labels.reset}
        </Button>
      </Stack>
    </Stack>
  );
}

function SummaryDemo({
  daily,
  labels,
}: {
  daily: boolean;
  labels: { replay: string; continued: string; review: string };
}) {
  const [round, setRound] = useState(0);
  const [action, setAction] = useState("");

  return (
    <Stack gap="md" alignItems="stretch">
      <SessionSummary
        key={round}
        variant={daily ? "daily" : "lesson"}
        correct={daily ? 10 : 8}
        total={10}
        xp={daily ? 240 : 120}
        streak={daily ? 6 : 5}
        onContinue={() => setAction(labels.continued)}
        onReviewMistakes={() => setAction(labels.review)}
      />
      <Stack direction="row" gap="sm" alignItems="center" wrap>
        <Button size="small" variant="secondary" onClick={() => setRound((value) => value + 1)}>
          {labels.replay}
        </Button>
        {action ? (
          <Text variant="body-sm" tone="muted">
            {action}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}

function PathDemo({
  titles,
  labels,
}: {
  titles: string[];
  labels: { reset: string; opened: string };
}) {
  const [reached, setReached] = useState(2);
  const [opened, setOpened] = useState("");
  const lessons: CanopLessonPathLesson[] = titles.map((title, index) => ({
    id: `lesson-${index}`,
    title,
    status: statusAt(index, reached),
  }));

  function open(lesson: CanopLessonPathLesson) {
    setOpened(`${labels.opened} ${lesson.title}`);
    if (lesson.status === "current") setReached((value) => value + 1);
  }

  return (
    <Stack gap="md" alignItems="stretch">
      <LessonPath lessons={lessons} onSelect={open} />
      <Stack direction="row" gap="sm" alignItems="center" wrap>
        <Button
          size="small"
          variant="secondary"
          onClick={() => {
            setReached(2);
            setOpened("");
          }}
        >
          {labels.reset}
        </Button>
        {opened ? (
          <Text variant="body-sm" tone="muted">
            {opened}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  );
}

const fr = {
  intro:
    "Les pièces de la progression : la barre de session et la jauge d'XP, l'écran de fin de session, et le parcours des leçons dessiné comme une route jalonnée de panneaux. Les animations suivent des ressorts doux et s'arrêtent net en mouvement réduit.",
  sections: {
    xpBar: "La barre de progression",
    summary: "Le récapitulatif de session",
    path: "Le parcours des leçons",
    api: "API",
  },
  demos: {
    sessionTitle: "La session, question par question",
    sessionDescription:
      'variant="session" lit « Question 3 sur 10 » aux lecteurs d\'écran. Le remplissage glisse sur un ressort ; aucune bulle de gain sur cette variante.',
    xpTitle: "La jauge d'XP et son gain",
    xpDescription:
      "Chaque gain fait jaillir une bulle « +20 XP » au bout de la jauge, allume brièvement le remplissage et compte la valeur jusqu'à sa cible. Le gain est annoncé une fois aux lecteurs d'écran.",
    summaryTitle: "Fin de leçon",
    summaryDescription:
      "Score, XP comptée depuis zéro et série de jours, en tuiles qui entrent en cascade. Le bouton de révision n'apparaît que s'il reste des erreurs et qu'un onReviewMistakes est fourni.",
    dailyTitle: "Défi du jour",
    dailyDescription:
      "variant=\"daily\" met l'XP en avant : tuile ambrée, pastille ×2 qui éclot après l'entrée. Le composant ne double rien : xp est la valeur déjà créditée.",
    pathTitle: "Une route, un panneau par leçon",
    pathDescription:
      "Losange, triangle, octogone et disque se succèdent le long d'une route qui serpente selon la largeur disponible. Touchez la leçon en cours pour la terminer : la ligne ambrée avance d'un jalon. Les leçons verrouillées restent atteignables au clavier mais ne s'ouvrent pas.",
    next: "Question suivante",
    restart: "Recommencer",
    level: "Niveau 3",
    small: "+20 XP",
    big: "+50 XP",
    reset: "Remettre à zéro",
    replay: "Rejouer l'entrée",
    continued: "Continuer touché",
    review: "Revoir les erreurs touché",
    opened: "Leçon ouverte :",
  },
  props: {
    xpValue: "Valeur courante : numéro de la question ou XP acquise. Ramenée entre 0 et max.",
    xpMax: "Valeur maximale : nombre de questions ou XP du palier.",
    xpVariant:
      "session : barre de session en couleur primaire, sans bulle. xp : jauge ambrée avec l'icône éclair, le décompte et la bulle de gain.",
    xpLabel: "Libellé affiché au-dessus de la barre, repris comme nom accessible.",
    xpShowValue: "Affiche la valeur sur la droite (« 3 / 10 », « 120 / 200 XP »).",
    xpColor: "Couleur du thème du remplissage. Par défaut : accent en xp, primary en session.",
    xpAnimated: "Ressort du remplissage, bulle animée et décompte. Coupé en mouvement réduit.",
    xpAriaLabel: "Nom accessible explicite, prioritaire sur label et le libellé traduit.",
    correct: "Nombre de bonnes réponses, ramené entre 0 et total.",
    total: "Nombre de questions de la session.",
    xp: "XP gagnés, déjà multipliés en défi du jour. Comptés depuis zéro à l'affichage.",
    streak: "Série de jours en cours. Sans valeur, la tuile n'est pas rendue.",
    summaryVariant: "lesson : fin de leçon. daily : défi du jour, XP mise en avant avec ×2.",
    title: "Titre. Par défaut « Session terminée ! » ou « Défi du jour relevé ! ».",
    message: "Phrase sous le titre. Par défaut, choisie selon le score.",
    titleLevel: "Niveau de la balise du titre (h1 à h4).",
    onContinue: "Action principale. Sans elle, le bouton n'est pas rendu.",
    onReviewMistakes: "Revoir les erreurs. Bouton rendu seulement s'il reste des erreurs.",
    continueLabel: "Libellé du bouton Continuer.",
    reviewLabel: "Libellé du bouton de révision. Par défaut « Revoir les 2 erreurs ».",
    summaryAnimated:
      "Entrées en ressort, décompte de l'XP et pastille ×2. Coupé en mouvement réduit.",
    lessons: "Les leçons, dans l'ordre du parcours.",
    onSelect: "Appelé avec la leçon touchée. Jamais pour une leçon verrouillée.",
    pathAriaLabel: "Nom de la liste des leçons. Par défaut « Parcours des leçons ».",
    startLabel: "Texte de la bulle de la leçon en cours. Par défaut « C'est parti ! ».",
    pathAnimated: "Apparition des jalons, halo et bulle. Coupé en mouvement réduit.",
    lessonId: "Identifiant stable, utilisé comme clé.",
    lessonTitle: "Titre affiché sous le panneau et lu avec l'état.",
    lessonStatus: "done, current ou locked.",
    lessonSign: "Forme du panneau. Par défaut, losange, triangle, octogone puis disque.",
    lessonHref: "Fait du jalon un lien. Ignoré tant que la leçon est verrouillée.",
  },
};

const en: typeof fr = {
  intro:
    "The progression pieces: the session bar and the XP gauge, the end-of-session screen, and the lesson path drawn as a road lined with signs. Animations follow soft springs and stop dead under reduced motion.",
  sections: {
    xpBar: "The progress bar",
    summary: "The session summary",
    path: "The lesson path",
    api: "API",
  },
  demos: {
    sessionTitle: "The session, question by question",
    sessionDescription:
      'variant="session" reads “Question 3 of 10” to screen readers. The fill glides on a spring; no gain bubble on this variant.',
    xpTitle: "The XP gauge and its gain",
    xpDescription:
      "Each gain pops a “+20 XP” bubble at the head of the gauge, briefly lights the fill and counts the value up to its target. The gain is announced once to screen readers.",
    summaryTitle: "End of lesson",
    summaryDescription:
      "Score, XP counted from zero and day streak, in tiles that cascade in. The review button only shows when mistakes remain and onReviewMistakes is given.",
    dailyTitle: "Daily challenge",
    dailyDescription:
      'variant="daily" puts XP forward: amber tile, ×2 badge that pops after the entrance. The component doubles nothing: xp is the value already credited.',
    pathTitle: "One road, one sign per lesson",
    pathDescription:
      "Diamond, triangle, octagon and disc follow one another along a road that winds with the available width. Tap the current lesson to finish it: the amber line moves one milestone forward. Locked lessons stay reachable by keyboard but do not open.",
    next: "Next question",
    restart: "Start over",
    level: "Level 3",
    small: "+20 XP",
    big: "+50 XP",
    reset: "Reset",
    replay: "Replay entrance",
    continued: "Continue pressed",
    review: "Review mistakes pressed",
    opened: "Lesson opened:",
  },
  props: {
    xpValue: "Current value: question number or earned XP. Clamped between 0 and max.",
    xpMax: "Maximum value: number of questions or XP of the level.",
    xpVariant:
      "session: session bar in primary colour, no bubble. xp: amber gauge with the lightning icon, the count-up and the gain bubble.",
    xpLabel: "Label shown above the bar, reused as accessible name.",
    xpShowValue: "Shows the value on the right (“3 / 10”, “120 / 200 XP”).",
    xpColor: "Theme colour of the fill. Defaults to accent for xp, primary for session.",
    xpAnimated: "Fill spring, animated bubble and count-up. Off under reduced motion.",
    xpAriaLabel: "Explicit accessible name, takes precedence over label and the translated label.",
    correct: "Number of correct answers, clamped between 0 and total.",
    total: "Number of questions in the session.",
    xp: "XP earned, already multiplied for the daily challenge. Counted up from zero.",
    streak: "Current day streak. Without a value, the tile is not rendered.",
    summaryVariant: "lesson: end of lesson. daily: daily challenge, XP put forward with ×2.",
    title: "Title. Defaults to “Session complete!” or “Daily challenge done!”.",
    message: "Sentence under the title. Defaults to one picked from the score.",
    titleLevel: "Heading tag level of the title (h1 to h4).",
    onContinue: "Main action. Without it, the button is not rendered.",
    onReviewMistakes: "Review mistakes. Button rendered only when mistakes remain.",
    continueLabel: "Label of the Continue button.",
    reviewLabel: "Label of the review button. Defaults to “Review the 2 mistakes”.",
    summaryAnimated: "Spring entrances, XP count-up and ×2 badge. Off under reduced motion.",
    lessons: "The lessons, in path order.",
    onSelect: "Called with the pressed lesson. Never for a locked lesson.",
    pathAriaLabel: "Name of the lesson list. Defaults to “Lesson path”.",
    startLabel: "Text of the current lesson bubble. Defaults to “Let's go!”.",
    pathAnimated: "Milestone entrance, halo and bubble. Off under reduced motion.",
    lessonId: "Stable identifier, used as key.",
    lessonTitle: "Title shown under the sign and read with the status.",
    lessonStatus: "done, current or locked.",
    lessonSign: "Sign shape. Defaults to diamond, triangle, octagon then disc.",
    lessonHref: "Turns the milestone into a link. Ignored while the lesson is locked.",
  },
};

const texts = { fr, en };

export default function ProgressionDoc() {
  const locale = useDocLocale();
  const t = texts[locale];

  const xpBarRows: PropRow[] = [
    { name: "value", type: "number", required: true, description: t.props.xpValue },
    { name: "max", type: "number", required: true, description: t.props.xpMax },
    {
      name: "variant",
      type: '"xp" | "session"',
      defaultValue: '"xp"',
      description: t.props.xpVariant,
    },
    { name: "label", type: "string", description: t.props.xpLabel },
    { name: "showValue", type: "boolean", defaultValue: "true", description: t.props.xpShowValue },
    { name: "color", type: "CanopXpBarColor", description: t.props.xpColor },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.xpAnimated },
    { name: "ariaLabel", type: "string", description: t.props.xpAriaLabel },
  ];

  const summaryRows: PropRow[] = [
    { name: "correct", type: "number", required: true, description: t.props.correct },
    { name: "total", type: "number", required: true, description: t.props.total },
    { name: "xp", type: "number", required: true, description: t.props.xp },
    { name: "streak", type: "number", description: t.props.streak },
    {
      name: "variant",
      type: '"lesson" | "daily"',
      defaultValue: '"lesson"',
      description: t.props.summaryVariant,
    },
    { name: "title", type: "string", description: t.props.title },
    { name: "message", type: "string", description: t.props.message },
    {
      name: "titleLevel",
      type: "CanopHeadingLevel",
      defaultValue: "2",
      description: t.props.titleLevel,
    },
    { name: "onContinue", type: "() => void", description: t.props.onContinue },
    { name: "onReviewMistakes", type: "() => void", description: t.props.onReviewMistakes },
    { name: "continueLabel", type: "string", description: t.props.continueLabel },
    { name: "reviewLabel", type: "string", description: t.props.reviewLabel },
    {
      name: "animated",
      type: "boolean",
      defaultValue: "true",
      description: t.props.summaryAnimated,
    },
  ];

  const pathRows: PropRow[] = [
    {
      name: "lessons",
      type: "CanopLessonPathLesson[]",
      required: true,
      description: t.props.lessons,
    },
    {
      name: "onSelect",
      type: "(lesson: CanopLessonPathLesson) => void",
      description: t.props.onSelect,
    },
    { name: "ariaLabel", type: "string", description: t.props.pathAriaLabel },
    { name: "startLabel", type: "string", description: t.props.startLabel },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.pathAnimated },
  ];

  const lessonRows: PropRow[] = [
    { name: "id", type: "string", required: true, description: t.props.lessonId },
    { name: "title", type: "string", required: true, description: t.props.lessonTitle },
    {
      name: "status",
      type: '"done" | "current" | "locked"',
      required: true,
      description: t.props.lessonStatus,
    },
    {
      name: "sign",
      type: '"diamond" | "triangle" | "octagon" | "disc"',
      description: t.props.lessonSign,
    },
    { name: "href", type: "string", description: t.props.lessonHref },
  ];

  return (
    <DocPage title="Progression" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.xpBar}>
        <DemoCard
          title={t.demos.sessionTitle}
          description={t.demos.sessionDescription}
          code={xpBarCode}
          align="stretch"
        >
          <SessionDemo labels={{ next: t.demos.next, restart: t.demos.restart }} />
        </DemoCard>
        <DemoCard
          title={t.demos.xpTitle}
          description={t.demos.xpDescription}
          code={xpBarCode}
          align="stretch"
        >
          <XpDemo
            labels={{
              level: t.demos.level,
              small: t.demos.small,
              big: t.demos.big,
              reset: t.demos.reset,
            }}
          />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.summary}>
        <DemoCard
          title={t.demos.summaryTitle}
          description={t.demos.summaryDescription}
          code={summaryCode}
          align="stretch"
        >
          <SummaryDemo
            daily={false}
            labels={{
              replay: t.demos.replay,
              continued: t.demos.continued,
              review: t.demos.review,
            }}
          />
        </DemoCard>
        <DemoCard
          title={t.demos.dailyTitle}
          description={t.demos.dailyDescription}
          code={summaryCode}
          align="stretch"
        >
          <SummaryDemo
            daily
            labels={{
              replay: t.demos.replay,
              continued: t.demos.continued,
              review: t.demos.review,
            }}
          />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.path}>
        <DemoCard
          title={t.demos.pathTitle}
          description={t.demos.pathDescription}
          code={pathCode}
          align="stretch"
        >
          <PathDemo
            titles={LESSON_TITLES[locale]}
            labels={{ reset: t.demos.reset, opened: t.demos.opened }}
          />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.api}>
        <PropsTable title="<XpBar />" rows={xpBarRows} />
        <PropsTable title="<SessionSummary />" rows={summaryRows} />
        <PropsTable title="<LessonPath />" rows={pathRows} />
        <PropsTable title="CanopLessonPathLesson" rows={lessonRows} />
      </DocSection>
    </DocPage>
  );
}
