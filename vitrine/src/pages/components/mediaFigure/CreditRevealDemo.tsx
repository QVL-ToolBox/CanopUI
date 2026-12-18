import { Button, MediaFigure, Stack } from "@canop/ui";
import { CROSSROAD_SCENE } from "../answerSheet/demoImages";
import { useCreditRevealDemo } from "./useCreditRevealDemo";

export interface CreditRevealDemoLabels {
  sceneAlt: string;
  reveal: string;
  hide: string;
}

export interface CreditRevealDemoProps {
  labels: CreditRevealDemoLabels;
}

const SCENE_CREDIT = {
  author: "CanopUI",
  license: "CC BY-SA 4.0",
  sourceUrl: "https://canopui.qvl-project.com/",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export function CreditRevealDemo({ labels }: CreditRevealDemoProps) {
  const demo = useCreditRevealDemo();

  return (
    <Stack gap="md" alignItems="stretch">
      <MediaFigure
        src={CROSSROAD_SCENE}
        alt={labels.sceneAlt}
        aspectRatio="16 / 9"
        attribution={SCENE_CREDIT}
        showAttribution={demo.revealed}
      />
      <Stack direction="row">
        <Button variant="secondary" onClick={demo.toggle}>
          {demo.revealed ? labels.hide : labels.reveal}
        </Button>
      </Stack>
    </Stack>
  );
}
