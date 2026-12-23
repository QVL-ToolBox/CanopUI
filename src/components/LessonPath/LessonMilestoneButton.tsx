import ButtonBase from "@mui/material/ButtonBase";
import type { MouseEvent, ReactNode } from "react";
import { milestoneButtonSx } from "./lessonPathSx";
import type { CanopLessonStatus } from "./lessonPathTypes";

interface LessonMilestoneButtonProps {
  status: CanopLessonStatus;
  accessibleName: string;
  href?: string;
  onClick: (event: MouseEvent<HTMLElement>) => void;
  children: ReactNode;
}

export function LessonMilestoneButton({
  status,
  accessibleName,
  href,
  onClick,
  children,
}: LessonMilestoneButtonProps) {
  const shared = {
    onClick,
    "aria-label": accessibleName,
    "aria-disabled": status === "locked" || undefined,
    "aria-current": status === "current" ? ("step" as const) : undefined,
    disableRipple: true,
    sx: milestoneButtonSx(status),
  };

  return href ? (
    <ButtonBase href={href} draggable={false} {...shared}>
      {children}
    </ButtonBase>
  ) : (
    <ButtonBase {...shared}>{children}</ButtonBase>
  );
}
