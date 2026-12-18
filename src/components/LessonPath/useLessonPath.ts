import { useMemo } from "react";
import { useTranslation } from "../../i18n";
import { useReducedMotion } from "../../motion";
import {
  bubbleMaxWidthFor,
  bubbleSideFor,
  layoutLessonPath,
  type LessonBubbleSide,
  type LessonPoint,
} from "./lessonPathGeometry";
import { SIGN_CYCLE, type CanopLessonPathLesson, type CanopLessonSign } from "./lessonPathTypes";
import { useRemWidth } from "./useRemWidth";

const MOBILE_WIDTH_BEFORE_MEASURE = 20;

export interface LessonMilestoneModel {
  lesson: CanopLessonPathLesson;
  index: number;
  point: LessonPoint;
  sign: CanopLessonSign;
  bubbleSide: LessonBubbleSide;
  bubbleMaxWidth: number;
}

export interface UseLessonPathParams {
  lessons: CanopLessonPathLesson[];
  ariaLabel?: string;
  startLabel?: string;
  animated: boolean;
}

export interface UseLessonPathResult {
  ref: (node: HTMLDivElement | null) => void;
  width: number;
  height: number;
  road: string;
  traveled: string;
  milestones: LessonMilestoneModel[];
  accessibleName: string;
  startLabel: string;
  play: boolean;
}

function reachedIndexOf(lessons: CanopLessonPathLesson[]): number {
  const current = lessons.findIndex((lesson) => lesson.status === "current");
  if (current >= 0) return current;
  return lessons.map((lesson) => lesson.status).lastIndexOf("done");
}

export function useLessonPath({
  lessons,
  ariaLabel,
  startLabel,
  animated,
}: UseLessonPathParams): UseLessonPathResult {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const { ref, width } = useRemWidth<HTMLDivElement>(MOBILE_WIDTH_BEFORE_MEASURE);
  const reachedIndex = reachedIndexOf(lessons);
  const geometry = useMemo(
    () => layoutLessonPath(lessons.length, width, reachedIndex),
    [lessons.length, width, reachedIndex],
  );

  const milestones = lessons.map((lesson, index) => {
    const point = geometry.points[index];
    const bubbleSide = bubbleSideFor(point, width);
    return {
      lesson,
      index,
      point,
      sign: lesson.sign ?? SIGN_CYCLE[index % SIGN_CYCLE.length],
      bubbleSide,
      bubbleMaxWidth: bubbleMaxWidthFor(point, width, bubbleSide),
    };
  });

  return {
    ref,
    width: geometry.width,
    height: geometry.height,
    road: geometry.road,
    traveled: geometry.traveled,
    milestones,
    accessibleName: ariaLabel ?? t("canop.lessonPath.label"),
    startLabel: startLabel ?? t("canop.lessonPath.start"),
    play: animated && !reduced,
  };
}
