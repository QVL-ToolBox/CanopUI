import { Button, ProgressBar, Stack } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import { DocSection } from "../../../kit/DocSection";
import type { AnimationDemo } from "./animationDemo";
import { ANIMATION_TOTAL, animationCode } from "./animationDemos";
import type { AnimationsPageTexts } from "./animationsPageTexts";

export interface AnimationsSummaryProps {
  texts: AnimationsPageTexts;
  demos: AnimationDemo[];
  onSelect: (demo: AnimationDemo) => void;
}

export function AnimationsSummary({ texts, demos, onSelect }: AnimationsSummaryProps) {
  const locale = useDocLocale();

  return (
    <DocSection title={texts.summary}>
      <ProgressBar
        value={(demos.length / ANIMATION_TOTAL) * 100}
        label={texts.ready(demos.length, ANIMATION_TOTAL)}
        animated={false}
      />
      <Stack direction="row" gap="xs" wrap role="group" ariaLabel={texts.summary}>
        {demos.map((demo) => (
          <Button
            key={animationCode(demo)}
            variant="tonal"
            size="small"
            onClick={() => onSelect(demo)}
          >
            {`${animationCode(demo)} · ${demo.title[locale]}`}
          </Button>
        ))}
      </Stack>
    </DocSection>
  );
}
