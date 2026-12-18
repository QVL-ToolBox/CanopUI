import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { Button } from "../Button";
import { Card } from "../Card";
import { Stack } from "../Stack";
import { Text } from "../Text";
import type { CanopAnswerSheetProps } from "./AnswerSheet";
import { AnswerSheetHeader } from "./AnswerSheetHeader";
import { AnswerSheetSource } from "./AnswerSheetSource";
import { answerSheetActionSx, answerSheetAnchorSx, answerSheetBodySx } from "./answerSheetSx";
import { useAnswerSheet } from "./useAnswerSheet";

export type AnswerSheetPanelProps = Omit<CanopAnswerSheetProps, "open">;

export function AnswerSheetPanel({
  verdict,
  explanation,
  source,
  title,
  continueLabel,
  onContinue,
  onClose,
  headingLevel = 2,
  animated = true,
}: AnswerSheetPanelProps) {
  const sheet = useAnswerSheet({
    verdict,
    title,
    continueLabel,
    hasExplanation: Boolean(explanation),
    onContinue,
    onClose,
    animated,
  });

  return (
    <Box
      ref={sheet.panelRef}
      component="section"
      role="dialog"
      aria-modal={false}
      aria-labelledby={sheet.titleId}
      aria-describedby={sheet.explanationId}
      tabIndex={-1}
      onKeyDown={sheet.handleKeyDown}
      data-verdict={verdict}
      sx={answerSheetAnchorSx}
    >
      <motion.div {...sheet.motion.panel}>
        <Card variant="floating" tone={sheet.verdictModel.tone}>
          <Stack direction={{ xs: "column", md: "row" }} gap="md" justifyContent="space-between">
            <Box sx={answerSheetBodySx}>
              <Stack gap="sm">
                <AnswerSheetHeader
                  model={sheet.verdictModel}
                  title={sheet.titleText}
                  titleId={sheet.titleId}
                  headingLevel={headingLevel}
                  markMotion={sheet.motion.mark}
                  closeLabel={sheet.closeLabel}
                  onClose={onClose}
                />
                {explanation ? (
                  <Box id={sheet.explanationId}>
                    <Text as="div" variant="body-md">
                      {explanation}
                    </Text>
                  </Box>
                ) : null}
                {source ? <AnswerSheetSource source={source} /> : null}
              </Stack>
            </Box>
            <Box sx={answerSheetActionSx}>
              <Button variant="primary" size="large" fullWidth onClick={sheet.handleContinue}>
                {sheet.continueText}
              </Button>
            </Box>
          </Stack>
        </Card>
      </motion.div>
    </Box>
  );
}
