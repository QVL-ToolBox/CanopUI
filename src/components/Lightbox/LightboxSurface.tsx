import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { motion } from "framer-motion";
import { withoutFocusRing } from "../../interaction";
import { Stack } from "../Stack";
import type { CanopLightboxItem } from "./Lightbox";
import { LightboxControl } from "./LightboxControl";
import { LightboxMedia } from "./LightboxMedia";
import type { CanopLightboxMotion } from "./useLightbox";
import { useLightboxFlight } from "./useLightboxFlight";

const MotionBox = motion.create(Box);

export interface LightboxSurfaceProps {
  item: CanopLightboxItem;
  mediaKey: string;
  titleId: string;
  animation: CanopLightboxMotion;
  hasMultiple: boolean;
  counterLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  getThumbnail: () => HTMLElement | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxSurface({
  item,
  mediaKey,
  titleId,
  animation,
  hasMultiple,
  counterLabel,
  closeLabel,
  previousLabel,
  nextLabel,
  getThumbnail,
  onClose,
  onPrev,
  onNext,
}: LightboxSurfaceProps) {
  const frameRef = useLightboxFlight({ mediaKey, getThumbnail });

  return (
    <Box
      role="dialog"
      aria-modal="true"
      aria-labelledby={item.title ? titleId : undefined}
      tabIndex={-1}
      sx={{
        position: "fixed",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        inset: 0,
        padding: { xs: "var(--canop-spacing-md)", md: "var(--canop-spacing-2xl)" },
        ...withoutFocusRing,
      }}
    >
      <LightboxControl
        icon="close"
        iconSize="sm"
        label={closeLabel}
        placement="corner"
        animation={animation}
        onClick={onClose}
      />

      {hasMultiple ? (
        <LightboxControl
          icon="caretLeft"
          iconSize="md"
          label={previousLabel}
          placement="start"
          animation={animation}
          onClick={onPrev}
        />
      ) : null}

      <Stack gap="sm" alignItems="center">
        <LightboxMedia item={item} frameRef={frameRef} />
        <MotionBox
          id={titleId}
          initial={animation.initial}
          animate={animation.animate}
          exit={animation.exit}
          transition={animation.transition}
          sx={{
            textAlign: "center",
          }}
        >
          {item.title ? (
            <Typography
              variant="subtitle1"
              sx={{
                color: "common.white",
              }}
            >
              {item.title}
            </Typography>
          ) : null}
          {hasMultiple ? (
            <Typography
              variant="caption"
              sx={{
                color: "common.white",
                opacity: 0.8,
              }}
            >
              {counterLabel}
            </Typography>
          ) : null}
        </MotionBox>
      </Stack>

      {hasMultiple ? (
        <LightboxControl
          icon="caretRight"
          iconSize="md"
          label={nextLabel}
          placement="end"
          animation={animation}
          onClick={onNext}
        />
      ) : null}
    </Box>
  );
}
