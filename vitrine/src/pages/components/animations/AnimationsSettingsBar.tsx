import Box from "@mui/material/Box";
import { Button, Icon, Stack, squircleSurface, useCanopTheme } from "@canop/ui";
import type { UseReducedMotionSimulationResult } from "../../../motion/useReducedMotionSimulation";
import type { AnimationsPageTexts } from "./animationsPageTexts";

export interface AnimationsSettingsBarProps {
  texts: AnimationsPageTexts;
  motion: UseReducedMotionSimulationResult;
}

const BELOW_FLOATING_SETTINGS = "4.5rem";

function reducedMotionLabel(
  texts: AnimationsPageTexts,
  { forcedBySystem, simulated }: UseReducedMotionSimulationResult,
): string {
  if (forcedBySystem) return texts.reducedBySystem;
  return simulated ? texts.reducedOn : texts.reducedOff;
}

export function AnimationsSettingsBar({ texts, motion }: AnimationsSettingsBarProps) {
  const { resolvedMode, toggleMode } = useCanopTheme();
  const dark = resolvedMode === "dark";

  return (
    <Box
      sx={{
        ...squircleSurface({
          radius: "var(--canop-radius-md)",
          background: "var(--canop-palette-background-paper)",
          borderColor: "var(--canop-palette-divider)",
          position: "sticky",
        }),
        top: { xs: BELOW_FLOATING_SETTINGS, md: "1rem" },
        zIndex: 2,
        padding: "0.5rem",
      }}
    >
      <Stack direction="row" gap="xs" wrap role="group" ariaLabel={texts.settings}>
        <Button
          variant="tonal"
          size="small"
          onClick={toggleMode}
          startIcon={<Icon name={dark ? "sun" : "moon"} size="xs" />}
        >
          {dark ? texts.switchToLight : texts.switchToDark}
        </Button>
        <Button
          variant={motion.reduced ? "primary" : "tonal"}
          size="small"
          disabled={motion.forcedBySystem}
          onClick={motion.toggleSimulation}
          startIcon={<Icon name={motion.reduced ? "pause" : "play"} size="xs" />}
        >
          {reducedMotionLabel(texts, motion)}
        </Button>
      </Stack>
    </Box>
  );
}
