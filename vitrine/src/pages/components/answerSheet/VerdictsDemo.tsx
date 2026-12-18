import {
  AnswerSheet,
  Button,
  SegmentedControl,
  Stack,
  type CanopAnswerVerdict,
  type CanopSegmentedControlOption,
} from "@canop/ui";
import { useVerdictsDemo } from "./useVerdictsDemo";

export interface VerdictsDemoLabels {
  picker: string;
  verdicts: Record<CanopAnswerVerdict, string>;
  show: string;
  explanation: string;
}

export interface VerdictsDemoProps {
  labels: VerdictsDemoLabels;
}

const VERDICT_ORDER: CanopAnswerVerdict[] = ["correct", "partial", "incorrect"];

export function VerdictsDemo({ labels }: VerdictsDemoProps) {
  const demo = useVerdictsDemo();
  const options: CanopSegmentedControlOption<CanopAnswerVerdict>[] = VERDICT_ORDER.map(
    (verdict) => ({ value: verdict, label: labels.verdicts[verdict] }),
  );

  return (
    <Stack gap="md" alignItems="stretch">
      <Stack direction={{ xs: "column", sm: "row" }} gap="sm" alignItems="start" wrap>
        <SegmentedControl
          value={demo.verdict}
          onChange={demo.chooseVerdict}
          options={options}
          ariaLabel={labels.picker}
        />
        <Button variant="secondary" onClick={demo.show}>
          {labels.show}
        </Button>
      </Stack>
      <AnswerSheet
        open={demo.open}
        verdict={demo.verdict}
        explanation={labels.explanation}
        onContinue={demo.hide}
        onClose={demo.hide}
      />
    </Stack>
  );
}
