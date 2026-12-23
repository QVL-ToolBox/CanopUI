import { tokens } from "../tokens";

const PHONE_SHORT_SIDE = `${tokens.breakpoints.values.sm}${tokens.breakpoints.unit}`;

export const PHONE_MEDIA = `@media (pointer: coarse) and (max-width: ${PHONE_SHORT_SIDE}), (pointer: coarse) and (max-height: ${PHONE_SHORT_SIDE})`;
