import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { Text } from "../Text";
import { LessonMilestoneButton } from "./LessonMilestoneButton";
import { LessonSign } from "./LessonSign";
import { milestoneEntrance } from "./lessonPathMotion";
import { bubbleSx, captionSx, milestoneItemSx } from "./lessonPathSx";
import type { CanopLessonPathLesson } from "./lessonPathTypes";
import { useLessonMilestone } from "./useLessonMilestone";
import type { LessonMilestoneModel } from "./useLessonPath";

const MotionBox = motion.create(Box);

interface LessonMilestoneProps {
  milestone: LessonMilestoneModel;
  startLabel: string;
  play: boolean;
  onSelect?: (lesson: CanopLessonPathLesson) => void;
}

export function LessonMilestone({ milestone, startLabel, play, onSelect }: LessonMilestoneProps) {
  const { lesson, index, point, sign, bubbleSide, bubbleMaxWidth } = milestone;
  const { accessibleName, locked, current, href, handleClick } = useLessonMilestone(
    lesson,
    onSelect,
  );

  return (
    <Box component="li" data-status={lesson.status} sx={milestoneItemSx(point)}>
      <MotionBox {...milestoneEntrance(play, index)}>
        <LessonMilestoneButton
          status={lesson.status}
          accessibleName={accessibleName}
          href={href}
          onClick={handleClick}
        >
          <LessonSign sign={sign} status={lesson.status} play={play}>
            {current ? (
              <Box sx={bubbleSx(bubbleSide, play, bubbleMaxWidth)}>{startLabel}</Box>
            ) : null}
          </LessonSign>
          <Box aria-hidden data-caption sx={captionSx(locked)}>
            <Text variant="label" tone="inherit" align="center" lines={2}>
              {lesson.title}
            </Text>
          </Box>
        </LessonMilestoneButton>
      </MotionBox>
    </Box>
  );
}
