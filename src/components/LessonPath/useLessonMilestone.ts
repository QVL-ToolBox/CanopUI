import { useCallback, type MouseEvent } from "react";
import { useTranslation } from "../../i18n";
import type { CanopLessonPathLesson } from "./lessonPathTypes";

export interface UseLessonMilestoneResult {
  accessibleName: string;
  locked: boolean;
  current: boolean;
  href?: string;
  handleClick: (event: MouseEvent<HTMLElement>) => void;
}

export function useLessonMilestone(
  lesson: CanopLessonPathLesson,
  onSelect?: (lesson: CanopLessonPathLesson) => void,
): UseLessonMilestoneResult {
  const { t } = useTranslation();
  const locked = lesson.status === "locked";

  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (locked) {
        event.preventDefault();
        return;
      }
      onSelect?.(lesson);
    },
    [locked, lesson, onSelect],
  );

  return {
    accessibleName: t(`canop.lessonPath.${lesson.status}`, { title: lesson.title }),
    locked,
    current: lesson.status === "current",
    href: locked ? undefined : lesson.href,
    handleClick,
  };
}
