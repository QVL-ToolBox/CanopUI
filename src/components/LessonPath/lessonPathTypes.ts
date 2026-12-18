export type CanopLessonStatus = "done" | "current" | "locked";

export type CanopLessonSign = "diamond" | "triangle" | "octagon" | "disc";

export interface CanopLessonPathLesson {
  id: string;
  title: string;
  status: CanopLessonStatus;
  sign?: CanopLessonSign;
  href?: string;
}

export const SIGN_CYCLE: readonly CanopLessonSign[] = ["diamond", "triangle", "octagon", "disc"];
