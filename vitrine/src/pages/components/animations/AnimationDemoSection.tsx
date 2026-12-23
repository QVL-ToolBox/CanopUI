import Box from "@mui/material/Box";
import { Button, Icon, Stack, StatusChip, squircleSurface } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import { DocSection } from "../../../kit/DocSection";
import type { AnimationDemo } from "./animationDemo";
import { animationAnchor, animationCode } from "./animationDemos";
import { useReplay } from "./useReplay";

export interface AnimationDemoSectionProps {
  demo: AnimationDemo;
  reduced: boolean;
  replayLabel: string;
}

const CLEAR_OF_SETTINGS_BAR = { xs: "11rem", md: "6rem" };

export function AnimationDemoSection({ demo, reduced, replayLabel }: AnimationDemoSectionProps) {
  const locale = useDocLocale();
  const { run, replay } = useReplay();
  const { Component } = demo;

  return (
    <Box
      id={animationAnchor(demo)}
      sx={{
        minWidth: 0,
        scrollMarginTop: CLEAR_OF_SETTINGS_BAR,
        "&& [data-doc-section]": { scrollMarginTop: CLEAR_OF_SETTINGS_BAR },
      }}
    >
      <DocSection
        title={`${animationCode(demo)} · ${demo.title[locale]}`}
        description={demo.gesture[locale]}
      >
        <Stack gap="sm">
          <Box
            sx={{
              ...squircleSurface({
                radius: "var(--canop-radius-md)",
                background: "var(--canop-palette-background-default)",
                borderColor: "var(--canop-palette-divider)",
              }),
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5rem",
              minWidth: 0,
              minHeight: "9rem",
              padding: { xs: "1.5rem 1rem", md: "2.5rem 2rem" },
              "& > *": { minWidth: 0, maxWidth: "100%" },
            }}
          >
            <Component key={`${run}-${reduced}`} />
          </Box>
          <Stack direction="row" gap="sm" alignItems="center" justifyContent="space-between">
            <StatusChip label={`#${demo.ticket}`} size="small" />
            <Button
              variant="tonal"
              size="small"
              onClick={replay}
              startIcon={<Icon name="refresh" size="xs" />}
            >
              {replayLabel}
            </Button>
          </Stack>
        </Stack>
      </DocSection>
    </Box>
  );
}
