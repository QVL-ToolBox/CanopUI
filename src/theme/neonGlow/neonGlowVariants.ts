import type { CSSObject, ThemeOptions } from "@mui/material/styles";
import { hoverOrKeyboardFocus } from "../../interaction";
import {
  fieldHoverOrSelectKeyboardFocus,
  validFieldHoverOrSelectKeyboardFocus,
} from "../../interaction/interactionStates";
import { PALETTE_COLORS } from "../keyboardFocusMirroringHover";
import { glow, glowFilter, innerGlow, neonTextGlow } from "./glow";
import { neonFlicker } from "./neonFlicker";

export type CanopComponents = NonNullable<ThemeOptions["components"]>;

export type LightUp = (style: CSSObject) => CSSObject;

type GlowVariants<Name extends keyof CanopComponents> =
  NonNullable<CanopComponents[Name]> extends { variants?: infer Variants }
    ? NonNullable<Variants>
    : never;

type GlowVariant<Name extends keyof CanopComponents> =
  GlowVariants<Name> extends ReadonlyArray<infer Variant> ? Variant : never;

type AnyColor = (typeof PALETTE_COLORS)[number];
type StandardColor = Exclude<AnyColor, "accent">;

const ALL_COLORS = PALETTE_COLORS;
const STANDARD_COLORS = ALL_COLORS.filter((color): color is StandardColor => color !== "accent");
const TAB_INDICATOR_COLORS = ["primary", "secondary"] as const;
const GLOWING_HEADINGS = ["h1", "h2", "h3"] as const;

type TabIndicatorColor = (typeof TAB_INDICATOR_COLORS)[number];

const GLOW_EASE = "var(--canop-motion-duration-base) var(--canop-motion-ease-organic)";
const BOX_SHADOW_TRANSITION = `box-shadow ${GLOW_EASE}`;

export const GLOW_FILTER_TRANSITION = `filter ${GLOW_EASE}`;

const BUTTON_GLOW_VAR = "--canop-button-glow";
const BUTTON_GLOW = `var(${BUTTON_GLOW_VAR})`;

export const BUTTON_GLOW_SLOT = `var(${BUTTON_GLOW_VAR},)`;

const ICON = ".MuiSvgIcon-root";
const ENABLED = ":not(.Mui-disabled)";
const CHECKBOX_CHECKED = `&.Mui-checked${ENABLED}, &.MuiCheckbox-indeterminate${ENABLED}`;
const RADIO_CHECKED = `&.Mui-checked${ENABLED}`;
const ICON_GLOW_TRANSITION: CSSObject = { [`& ${ICON}`]: { transition: GLOW_FILTER_TRANSITION } };

function checkedIconGlow(checked: string, color: StandardColor): CSSObject {
  return {
    [checked]: {
      [`& ${ICON}`]: { filter: glowFilter(color, "rest") },
      [hoverOrKeyboardFocus(` ${ICON}`)]: { filter: glowFilter(color, "peak") },
    },
  };
}

function isGlowingHeading(value: unknown): boolean {
  return GLOWING_HEADINGS.some((heading) => heading === value);
}

function buttonColorGlow(color: AnyColor, lightUp: LightUp): GlowVariants<"MuiButton"> {
  return [
    {
      props: { variant: "contained", color },
      style: lightUp({
        [BUTTON_GLOW_VAR]: glowFilter(color, "rest"),
        filter: BUTTON_GLOW,
        [hoverOrKeyboardFocus()]: { [BUTTON_GLOW_VAR]: glowFilter(color, "peak") },
      }),
    },
    {
      props: (state) => state.variant !== "contained" && state.color === color,
      style: lightUp({
        [hoverOrKeyboardFocus()]: {
          [BUTTON_GLOW_VAR]: glowFilter(color, "rest"),
          filter: BUTTON_GLOW,
        },
      }),
    },
  ];
}

function switchColorGlow(color: StandardColor, lightUp: LightUp): GlowVariant<"MuiSwitch"> {
  return {
    props: { color },
    style: lightUp({
      [`& .MuiSwitch-switchBase.Mui-checked${ENABLED}`]: {
        "& .MuiSwitch-thumb": { boxShadow: glow(color, "rest") },
        "& + .MuiSwitch-track": { boxShadow: glow(color, "faint") },
      },
    }),
  };
}

function checkboxColorGlow(color: StandardColor, lightUp: LightUp): GlowVariant<"MuiCheckbox"> {
  return { props: { color }, style: lightUp(checkedIconGlow(CHECKBOX_CHECKED, color)) };
}

function radioColorGlow(color: StandardColor, lightUp: LightUp): GlowVariant<"MuiRadio"> {
  return { props: { color }, style: lightUp(checkedIconGlow(RADIO_CHECKED, color)) };
}

function sliderColorGlow(color: AnyColor, lightUp: LightUp): GlowVariant<"MuiSlider"> {
  return {
    props: { color },
    style: lightUp({
      [`&${ENABLED}`]: {
        "& .MuiSlider-thumb": { filter: glowFilter(color, "rest") },
        "& .MuiSlider-track": { boxShadow: innerGlow(color, "rest") },
      },
    }),
  };
}

function chipColorGlow(color: StandardColor, lightUp: LightUp): GlowVariants<"MuiChip"> {
  return [
    {
      props: { variant: "filled", color },
      style: lightUp({
        boxShadow: innerGlow(color, "rest"),
        "&.MuiChip-clickable": {
          [hoverOrKeyboardFocus()]: { boxShadow: innerGlow(color, "peak") },
        },
      }),
    },
    {
      props: { variant: "outlined", color },
      style: lightUp({ boxShadow: innerGlow(color, "faint") }),
    },
  ];
}

function badgeColorGlow(color: AnyColor, lightUp: LightUp): GlowVariant<"MuiBadge"> {
  return {
    props: { color },
    style: lightUp({ "& .MuiBadge-badge": { boxShadow: innerGlow(color, "rest") } }),
  };
}

function linearProgressColorGlow(
  color: AnyColor,
  lightUp: LightUp,
): GlowVariant<"MuiLinearProgress"> {
  return { props: { color }, style: lightUp({ boxShadow: glow(color, "faint") }) };
}

function circularProgressColorGlow(
  color: AnyColor,
  lightUp: LightUp,
): GlowVariant<"MuiCircularProgress"> {
  return {
    props: { color },
    style: lightUp({ "& .MuiCircularProgress-svg": { filter: glowFilter(color, "rest") } }),
  };
}

function tabsColorGlow(color: TabIndicatorColor, lightUp: LightUp): GlowVariant<"MuiTabs"> {
  return {
    props: { indicatorColor: color },
    style: lightUp({ "& .MuiTabs-indicator": { boxShadow: glow(color, "rest") } }),
  };
}

function buttonGlow(lightUp: LightUp): GlowVariants<"MuiButton"> {
  return [
    ...ALL_COLORS.flatMap((color) => buttonColorGlow(color, lightUp)),
    {
      props: {},
      style: lightUp({ "&.Mui-disabled, &.MuiButton-loading": { filter: "none" } }),
    },
  ];
}

function fieldGlow(lightUp: LightUp): GlowVariants<"MuiOutlinedInput"> {
  return [
    {
      props: {},
      style: lightUp({
        transition: GLOW_FILTER_TRANSITION,
        [validFieldHoverOrSelectKeyboardFocus()]: { filter: glowFilter("primary", "rest") },
        [fieldHoverOrSelectKeyboardFocus("&.Mui-error")]: { filter: glowFilter("error", "rest") },
      }),
    },
  ];
}

function switchGlow(lightUp: LightUp): GlowVariants<"MuiSwitch"> {
  return [
    {
      props: {},
      style: ({ theme }) =>
        lightUp({
          "& .MuiSwitch-thumb": { transition: BOX_SHADOW_TRANSITION },
          "& .MuiSwitch-track": {
            transition: theme.transitions.create(["opacity", "background-color", "box-shadow"], {
              duration: theme.transitions.duration.shortest,
            }),
          },
        }),
    },
    ...STANDARD_COLORS.map((color) => switchColorGlow(color, lightUp)),
  ];
}

function checkboxGlow(lightUp: LightUp): GlowVariants<"MuiCheckbox"> {
  return [
    { props: {}, style: lightUp(ICON_GLOW_TRANSITION) },
    ...STANDARD_COLORS.map((color) => checkboxColorGlow(color, lightUp)),
  ];
}

function radioGlow(lightUp: LightUp): GlowVariants<"MuiRadio"> {
  return [
    { props: {}, style: lightUp(ICON_GLOW_TRANSITION) },
    ...STANDARD_COLORS.map((color) => radioColorGlow(color, lightUp)),
  ];
}

function chipGlow(lightUp: LightUp): GlowVariants<"MuiChip"> {
  return [
    ...STANDARD_COLORS.flatMap((color) => chipColorGlow(color, lightUp)),
    { props: {}, style: lightUp({ "&.Mui-disabled": { boxShadow: "none" } }) },
  ];
}

function headingGlow(lightUp: LightUp): GlowVariants<"MuiTypography"> {
  return [
    {
      props: (state) => isGlowingHeading(state.variant),
      style: lightUp({ textShadow: neonTextGlow("primary"), ...neonFlicker }),
    },
  ];
}

export function neonGlowVariants(lightUp: LightUp) {
  return {
    MuiButton: buttonGlow(lightUp),
    MuiOutlinedInput: fieldGlow(lightUp),
    MuiSwitch: switchGlow(lightUp),
    MuiCheckbox: checkboxGlow(lightUp),
    MuiRadio: radioGlow(lightUp),
    MuiSlider: ALL_COLORS.map((color) => sliderColorGlow(color, lightUp)),
    MuiChip: chipGlow(lightUp),
    MuiBadge: ALL_COLORS.map((color) => badgeColorGlow(color, lightUp)),
    MuiLinearProgress: ALL_COLORS.map((color) => linearProgressColorGlow(color, lightUp)),
    MuiCircularProgress: ALL_COLORS.map((color) => circularProgressColorGlow(color, lightUp)),
    MuiTabs: TAB_INDICATOR_COLORS.map((color) => tabsColorGlow(color, lightUp)),
    MuiTypography: headingGlow(lightUp),
  } satisfies { [Name in keyof CanopComponents]?: GlowVariants<Name> };
}
