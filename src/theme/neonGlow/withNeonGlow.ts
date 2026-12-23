import { neonGlowVariants, type CanopComponents, type LightUp } from "./neonGlowVariants";

interface WithVariants<Variant> {
  variants?: Variant[] | undefined;
}

function glowing<Variant>(
  entry: WithVariants<Variant> | undefined,
  glowVariants: Variant[],
): { variants: Variant[] } {
  return { variants: [...(entry?.variants ?? []), ...glowVariants] };
}

export function withNeonGlow(lightUp: LightUp, components: CanopComponents): CanopComponents {
  const glow = neonGlowVariants(lightUp);
  const {
    MuiButton,
    MuiOutlinedInput,
    MuiSwitch,
    MuiCheckbox,
    MuiRadio,
    MuiSlider,
    MuiChip,
    MuiBadge,
    MuiLinearProgress,
    MuiCircularProgress,
    MuiTabs,
    MuiTypography,
  } = components;
  return {
    ...components,
    MuiButton: { ...MuiButton, ...glowing(MuiButton, glow.MuiButton) },
    MuiOutlinedInput: { ...MuiOutlinedInput, ...glowing(MuiOutlinedInput, glow.MuiOutlinedInput) },
    MuiSwitch: { ...MuiSwitch, ...glowing(MuiSwitch, glow.MuiSwitch) },
    MuiCheckbox: { ...MuiCheckbox, ...glowing(MuiCheckbox, glow.MuiCheckbox) },
    MuiRadio: { ...MuiRadio, ...glowing(MuiRadio, glow.MuiRadio) },
    MuiSlider: { ...MuiSlider, ...glowing(MuiSlider, glow.MuiSlider) },
    MuiChip: { ...MuiChip, ...glowing(MuiChip, glow.MuiChip) },
    MuiBadge: { ...MuiBadge, ...glowing(MuiBadge, glow.MuiBadge) },
    MuiLinearProgress: {
      ...MuiLinearProgress,
      ...glowing(MuiLinearProgress, glow.MuiLinearProgress),
    },
    MuiCircularProgress: {
      ...MuiCircularProgress,
      ...glowing(MuiCircularProgress, glow.MuiCircularProgress),
    },
    MuiTabs: { ...MuiTabs, ...glowing(MuiTabs, glow.MuiTabs) },
    MuiTypography: { ...MuiTypography, ...glowing(MuiTypography, glow.MuiTypography) },
  };
}
