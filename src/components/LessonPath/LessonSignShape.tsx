import { DISC_RADIUS, SIGN_CENTER, SIGN_POINTS } from "./lessonSignGeometry";
import type { CanopLessonSign } from "./lessonPathTypes";

const CORNER_ROUNDING = 6;

interface LessonSignShapeProps {
  sign: CanopLessonSign;
  fill: string;
  scale?: number;
  offsetY?: number;
}

export function LessonSignShape({ sign, fill, scale = 1, offsetY = 0 }: LessonSignShapeProps) {
  const { x, y } = SIGN_CENTER[sign];
  const transform = `translate(${x} ${y + offsetY}) scale(${scale}) translate(${-x} ${-y})`;

  if (sign === "disc") {
    return <circle cx={x} cy={y} r={DISC_RADIUS} fill={fill} transform={transform} />;
  }

  return (
    <polygon
      points={SIGN_POINTS[sign]}
      fill={fill}
      stroke={fill}
      strokeWidth={CORNER_ROUNDING}
      strokeLinejoin="round"
      transform={transform}
    />
  );
}
