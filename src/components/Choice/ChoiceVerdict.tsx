import Box from "@mui/material/Box";
import { useTranslation } from "../../i18n";
import { Icon } from "../Icon";
import { Stack } from "../Stack";
import { Text } from "../Text";
import type { CanopChoiceVerdict } from "./useChoice";

export interface ChoiceVerdictProps {
  verdict: CanopChoiceVerdict;
}

const MARK = {
  correct: { icon: "check", variant: "solid", color: "success", key: "canop.choice.correct" },
  incorrect: { icon: "close", variant: "solid", color: "error", key: "canop.choice.incorrect" },
  missed: { icon: "check", variant: "outline", color: "success", key: "canop.choice.missed" },
} as const;

export function ChoiceVerdict({ verdict }: ChoiceVerdictProps) {
  const { t } = useTranslation();
  const mark = MARK[verdict];
  const icon = (
    <Icon
      name={mark.icon}
      variant={mark.variant}
      size="sm"
      color={mark.color}
      title={t(mark.key)}
    />
  );

  if (verdict !== "missed") return icon;

  return (
    <Stack direction="row" gap="xs" alignItems="center">
      <Box component="span" aria-hidden>
        <Text variant="caption" tone="success" as="span">
          {t("canop.choice.missedCaption")}
        </Text>
      </Box>
      {icon}
    </Stack>
  );
}
