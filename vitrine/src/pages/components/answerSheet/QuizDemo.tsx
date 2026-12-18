import { AnswerSheet, Choice, MediaFigure, Stack, Text } from "@canop/ui";
import { YIELD_SIGN } from "./demoImages";
import { useQuizDemo } from "./useQuizDemo";

export interface QuizDemoLabels {
  prompt: string;
  alt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface QuizDemoProps {
  labels: QuizDemoLabels;
}

const ILLUSTRATION_CREDIT = {
  author: "CanopUI",
  license: "CC0 1.0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
};

const SOURCE_URL = "https://www.legifrance.gouv.fr/";

export function QuizDemo({ labels }: QuizDemoProps) {
  const quiz = useQuizDemo(labels.correctIndex);

  return (
    <Stack gap="md" alignItems="stretch">
      <MediaFigure
        src={YIELD_SIGN}
        alt={labels.alt}
        variant="illustration"
        aspectRatio="16 / 9"
        attribution={ILLUSTRATION_CREDIT}
        showAttribution={quiz.answered}
      />
      <Text variant="body-lg" weight="semibold">
        {labels.prompt}
      </Text>
      <Stack gap="sm" alignItems="stretch">
        {labels.options.map((option, index) => (
          <Choice
            key={option}
            state={quiz.stateOf(index)}
            disabled={quiz.answered}
            onClick={() => quiz.choose(index)}
          >
            <Text variant="body-md">{option}</Text>
          </Choice>
        ))}
      </Stack>
      <AnswerSheet
        open={quiz.answered}
        verdict={quiz.verdict}
        explanation={labels.explanation}
        source={{ label: labels.source, href: SOURCE_URL }}
        onContinue={quiz.restart}
      />
    </Stack>
  );
}
