import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { Heading, type CanopHeadingLevel } from "../Heading";
import { Icon } from "../Icon";
import { Stack } from "../Stack";
import { answerSheetMarkSx, answerSheetTitleColor } from "./answerSheetSx";
import type { AnswerSheetVerdictModel } from "./answerSheetVerdicts";
import type { AnswerSheetMotion } from "./useAnswerSheetMotion";

export interface AnswerSheetVerdictProps {
  model: AnswerSheetVerdictModel;
  title: string;
  titleId: string;
  headingLevel: CanopHeadingLevel;
  markMotion: AnswerSheetMotion;
}

const MARK_WRAPPER_STYLE = { display: "inline-flex", flexShrink: 0 } as const;

export function AnswerSheetVerdict({
  model,
  title,
  titleId,
  headingLevel,
  markMotion,
}: AnswerSheetVerdictProps) {
  return (
    <Stack direction="row" gap="sm" alignItems="center">
      <motion.span
        aria-hidden
        initial={markMotion.initial}
        animate={markMotion.animate}
        exit={markMotion.exit}
        transition={markMotion.transition}
        style={MARK_WRAPPER_STYLE}
      >
        <Box component="span" sx={answerSheetMarkSx(model.tone)}>
          <Icon name={model.icon} variant={model.iconVariant} size="sm" />
        </Box>
      </motion.span>
      <Box id={titleId} sx={{ minWidth: 0 }}>
        <Heading
          level={headingLevel}
          size={5}
          color={answerSheetTitleColor(model.tone)}
          gutterBottom={false}
        >
          {title}
        </Heading>
      </Box>
    </Stack>
  );
}
