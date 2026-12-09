import { ChristmasFlyingLimb } from "./ChristmasFlyingLimb";
import type { ChristmasFlyingGait } from "./christmasSceneTypes";

const HITCH = { x: 15.4, y: 8 };
const TO_HITCH = `translate(${HITCH.x} ${HITCH.y})`;
const FROM_HITCH = `translate(${-HITCH.x} ${-HITCH.y})`;

const FAR_ANTLER_SHIFT = "translate(1 0.3)";
const BODY =
  "M3.2 6.8C5 5.6 7.4 5.6 9.4 6C10.8 6.2 11.8 5.6 12.8 5.4C14.4 5.2 15.6 6.4 16.2 8C16.6 9.4 16 10.8 14.6 11.4C12.4 12.2 9.4 12.2 7 11.6C5.4 11.2 4 11 3.2 10.2C2.4 9.4 2.2 7.8 3.2 6.8Z";
const HEAD =
  "M11.6 6.2C13.4 4.8 15.6 3.4 17.6 2.4C18.4 1.9 19.3 2 20 2.7C20.9 3.6 21.8 4.5 22.5 5.2C23 5.7 22.9 6.4 22.3 6.6C21.6 6.8 20.8 6.6 20 6.3C19.5 6.2 19.2 6.3 18.9 6.7C18.2 7.8 17.1 9.2 16 10.4C14.6 9.6 12.8 8 11.6 6.2Z";
const EAR = "M18 2.8C17.2 1.8 16.2 1.4 15.2 1.6C15.8 2.4 16.8 3 17.6 3.2Z";
const PALE =
  "M3.4 6.9C2.4 6 1.2 5.8.4 6.2C.9 7 2 7.6 3 7.6ZM18.9 6.7C18.2 7.8 17.1 9.2 16 10.4C16.2 9 17 7.6 18.4 6.6Z";
const ANTLER =
  "M18.2 2.2C17.4.6 16.2-.8 15.6-2.4C15.2-3.6 15.8-4.6 16.8-5M18.4 2C19.2 1.2 20.2.9 21.2 1M17.2.4C18-.4 18.8-.8 19.6-1M15.7-1.8C14.9-2.2 14.2-2.4 13.4-2.4M15.4-3C15.2-4 14.8-4.8 14.2-5.2";
const COLLAR = "M14.6 5.4C15.4 6.8 15.9 8.2 16 9.8";

interface ChristmasFlyingReindeerProps {
  gait: ChristmasFlyingGait;
  placement: string;
}

export function ChristmasFlyingReindeer({ gait, placement }: ChristmasFlyingReindeerProps) {
  return (
    <g transform={`${placement} ${TO_HITCH}`} data-gait={gait}>
      <g data-bound="body">
        <g transform={FROM_HITCH}>
          <path data-part="antlerFar" d={ANTLER} transform={FAR_ANTLER_SHIFT} strokeWidth="0.6" />
          <ChristmasFlyingLimb limb="hind" />
          <ChristmasFlyingLimb limb="fore" />
          <path data-part="flyer" d={BODY} />
          <path data-part="flyer" d={EAR} />
          <path data-part="flyer" d={HEAD} />
          <path data-part="flyerPale" d={PALE} />
          <path data-part="gilt" d={COLLAR} strokeWidth="0.6" />
          <path data-part="antler" d={ANTLER} strokeWidth="0.7" />
        </g>
      </g>
    </g>
  );
}
