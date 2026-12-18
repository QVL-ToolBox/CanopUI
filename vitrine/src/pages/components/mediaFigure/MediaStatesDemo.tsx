import { CardGrid, MediaFigure, Stack, Text } from "@canop/ui";
import { CROSSROAD_SCENE, MISSING_IMAGE, YIELD_SIGN } from "../answerSheet/demoImages";

export interface MediaStatesDemoLabels {
  illustration: string;
  photo: string;
  missing: string;
  signAlt: string;
  sceneAlt: string;
  missingAlt: string;
}

export interface MediaStatesDemoProps {
  labels: MediaStatesDemoLabels;
}

const SCENE_CREDIT = {
  author: "CanopUI",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export function MediaStatesDemo({ labels }: MediaStatesDemoProps) {
  return (
    <CardGrid minItemWidth="14rem">
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          {labels.illustration}
        </Text>
        <MediaFigure src={YIELD_SIGN} alt={labels.signAlt} variant="illustration" />
      </Stack>
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          {labels.photo}
        </Text>
        <MediaFigure src={CROSSROAD_SCENE} alt={labels.sceneAlt} attribution={SCENE_CREDIT} />
      </Stack>
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          {labels.missing}
        </Text>
        <MediaFigure src={MISSING_IMAGE} alt={labels.missingAlt} />
      </Stack>
    </CardGrid>
  );
}
