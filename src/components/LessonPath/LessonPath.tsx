import Box from "@mui/material/Box";
import { LessonMilestone } from "./LessonMilestone";
import { LessonPathRoad } from "./LessonPathRoad";
import { milestoneListSx, pathRootSx } from "./lessonPathSx";
import type { CanopLessonPathLesson, CanopLessonSign, CanopLessonStatus } from "./lessonPathTypes";
import { useLessonPath } from "./useLessonPath";

export type { CanopLessonPathLesson, CanopLessonSign, CanopLessonStatus };

export interface CanopLessonPathProps {
  lessons: CanopLessonPathLesson[];
  onSelect?: (lesson: CanopLessonPathLesson) => void;
  ariaLabel?: string;
  startLabel?: string;
  animated?: boolean;
}

export function LessonPath({
  lessons,
  onSelect,
  ariaLabel,
  startLabel,
  animated = true,
}: CanopLessonPathProps) {
  const path = useLessonPath({ lessons, ariaLabel, startLabel, animated });

  return (
    <Box ref={path.ref} sx={pathRootSx(path.height)}>
      <LessonPathRoad
        width={path.width}
        height={path.height}
        road={path.road}
        traveled={path.traveled}
        play={path.play}
      />
      <Box component="ol" role="list" aria-label={path.accessibleName} sx={milestoneListSx()}>
        {path.milestones.map((milestone) => (
          <LessonMilestone
            key={milestone.lesson.id}
            milestone={milestone}
            startLabel={path.startLabel}
            play={path.play}
            onSelect={onSelect}
          />
        ))}
      </Box>
    </Box>
  );
}
