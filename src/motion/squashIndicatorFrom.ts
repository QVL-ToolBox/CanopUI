import { animate, motionValue } from "framer-motion";
import { motionSpring } from "./motionSpring";
import { travelSquash } from "./squash";

const IMPACT_COMPRESSION = 2.4;
const IMPACT_SWELL = 1.1;

function mix(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

export function squashIndicatorFrom(pill: HTMLElement, from: DOMRect, target: HTMLElement): void {
  const to = target.getBoundingClientRect();
  if (to.width === 0 || to.height === 0) return;

  const progress = motionValue(0);
  const departureX = from.left + from.width / 2 - (to.left + to.width / 2);
  const departureY = from.top + from.height / 2 - (to.top + to.height / 2);
  const direction = Math.sign(-departureX);

  const place = (crossed: number) => {
    const travelled = Math.min(crossed, 1);
    const impact = Math.max(crossed - 1, 0);
    const travel = travelSquash(impact > 0 ? 0 : progress.getVelocity());
    const compression = 1 - impact * IMPACT_COMPRESSION;
    const scaleX = mix(from.width / to.width, 1, travelled) * travel.scaleX * compression;
    const scaleY =
      mix(from.height / to.height, 1, travelled) * travel.scaleY * (1 + impact * IMPACT_SWELL);
    const pinnedToFarEdge = (direction * (1 - compression) * to.width) / 2;
    const x = mix(departureX, 0, travelled) + pinnedToFarEdge + (to.width * (1 - scaleX)) / 2;
    const y = mix(departureY, 0, travelled) + (to.height * (1 - scaleY)) / 2;
    pill.style.transform = `translateX(${x}px) translateY(${y}px) scaleX(${scaleX}) scaleY(${scaleY})`;
  };

  place(0);
  animate(progress, 1, {
    ...motionSpring.snappy,
    onUpdate: place,
    onComplete: () => {
      pill.style.transform = "";
    },
  });
}
