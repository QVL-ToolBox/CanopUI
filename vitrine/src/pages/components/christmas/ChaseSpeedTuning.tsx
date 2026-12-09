import { Button, Slider, Stack, Text } from "@canop/ui";
import type { DocLocale } from "../../../i18n/useDocLocale";
import { useChaseSpeedTuning, type ChaseSpeedDescriber } from "./useChaseSpeedTuning";

export interface ChaseSpeedTuningLabels {
  slider: string;
  reset: string;
  tooFast: string;
  describe: ChaseSpeedDescriber;
}

export interface ChaseSpeedTuningProps {
  locale: DocLocale;
  labels: ChaseSpeedTuningLabels;
}

export function ChaseSpeedTuning({ locale, labels }: ChaseSpeedTuningProps) {
  const { position, min, max, increment, tooFast, isDefault, describe, move, reset } =
    useChaseSpeedTuning(locale, labels.describe);

  return (
    <Stack gap="sm">
      <Slider
        value={position}
        onChange={move}
        min={min}
        max={max}
        step={increment}
        label={labels.slider}
        showValue
        format={describe}
      />
      <Stack direction="row" alignItems="center" justifyContent="space-between" gap="sm" wrap>
        <Text variant="body-sm" tone={tooFast ? "warning" : "muted"}>
          {tooFast ? labels.tooFast : null}
        </Text>
        <Button variant="tonal" size="small" onClick={reset} disabled={isDefault}>
          {labels.reset}
        </Button>
      </Stack>
    </Stack>
  );
}
