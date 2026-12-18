import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";
import { answerSheetDocTexts } from "./answerSheet/answerSheetDocTexts";
import { QuizDemo } from "./answerSheet/QuizDemo";
import { VerdictsDemo } from "./answerSheet/VerdictsDemo";

const importCode = `import { AnswerSheet } from "@canop/ui";`;

const quizCode = `<Stack gap="md">
  <MediaFigure src={question.image} alt={question.alt} attribution={question.credit} showAttribution={answered} />
  {question.options.map((option) => <Choice key={option.id} …>{option.label}</Choice>)}
  <AnswerSheet
    open={answered}
    verdict={verdict}
    explanation={question.explanation}
    source={{ label: "Code de la route, art. R415-7", href: question.sourceUrl }}
    onContinue={nextQuestion}
  />
</Stack>`;

const verdictsCode = `<AnswerSheet
  open={open}
  verdict="partial"
  explanation="Deux bonnes réponses étaient attendues : tu en as trouvé une."
  onContinue={nextQuestion}
  onClose={() => setOpen(false)}
/>`;

export default function AnswerSheetDoc() {
  const t = answerSheetDocTexts[useDocLocale()];

  const rows: PropRow[] = [
    { name: "open", type: "boolean", required: true, description: t.props.open },
    {
      name: "verdict",
      type: '"correct" | "incorrect" | "partial"',
      required: true,
      description: t.props.verdict,
    },
    { name: "onContinue", type: "() => void", required: true, description: t.props.onContinue },
    { name: "explanation", type: "ReactNode", description: t.props.explanation },
    {
      name: "source",
      type: "{ label: string; href?: string }",
      description: t.props.source,
    },
    { name: "title", type: "string", description: t.props.title },
    { name: "continueLabel", type: "string", description: t.props.continueLabel },
    { name: "onClose", type: "() => void", description: t.props.onClose },
    {
      name: "headingLevel",
      type: "1 | 2 | 3 | 4",
      defaultValue: "2",
      description: t.props.headingLevel,
    },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.animated },
  ];

  return (
    <DocPage title="AnswerSheet" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.usage}>
        <DemoCard
          title={t.quizTitle}
          description={t.quizDescription}
          code={quizCode}
          align="stretch"
        >
          <QuizDemo labels={t.quiz} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.verdicts}>
        <DemoCard
          title={t.verdictsTitle}
          description={t.verdictsDescription}
          code={verdictsCode}
          align="stretch"
        >
          <VerdictsDemo labels={t.verdicts} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.api}>
        <PropsTable title="<AnswerSheet />" rows={rows} />
      </DocSection>
    </DocPage>
  );
}
