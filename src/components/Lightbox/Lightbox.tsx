import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { AnimatePresence } from "framer-motion";
import { useId } from "react";
import { useTranslation } from "../../i18n";
import { OverlayBackdrop } from "../../motion/OverlayBackdrop";
import { LightboxSurface } from "./LightboxSurface";
import { useLightbox } from "./useLightbox";

export interface CanopLightboxItem {
  src: string;
  kind?: "image" | "document" | "video";
  alt?: string;
  title?: string;
}

export interface CanopLightboxProps {
  open: boolean;
  onClose: () => void;
  items: CanopLightboxItem[];
  index?: number;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  /**
   * Élément miniature du média d'index donné, ou `null` s'il n'est pas affiché. L'image part de
   * cette miniature et y retourne à la fermeture, qui lui rend aussi le focus. Sans miniature
   * visible, la visionneuse s'ouvre et se ferme en fondu.
   */
  getThumbnail?: (index: number) => HTMLElement | null;
}

export function Lightbox({
  open,
  onClose,
  items,
  index,
  initialIndex,
  onIndexChange,
  getThumbnail,
}: CanopLightboxProps) {
  const titleId = useId();
  const { t } = useTranslation();
  const {
    render,
    currentIndex,
    hasMultiple,
    goNext,
    goPrev,
    handleKeyDown,
    onExitComplete,
    getCurrentThumbnail,
    controlsMotion,
    backdropMotion,
  } = useLightbox({
    open,
    onClose,
    itemsCount: items.length,
    index,
    initialIndex,
    onIndexChange,
    getThumbnail,
  });

  const item = items[currentIndex];

  return (
    <Modal open={render} onClose={onClose} hideBackdrop>
      <Box onKeyDown={handleKeyDown} sx={{ position: "fixed", inset: 0 }}>
        <AnimatePresence onExitComplete={onExitComplete}>
          {open && item && (
            <OverlayBackdrop
              key="canop-lightbox-backdrop"
              animation={backdropMotion}
              onClick={onClose}
            />
          )}
          {open && item && (
            <LightboxSurface
              key="canop-lightbox-surface"
              item={item}
              mediaKey={`${currentIndex}:${item.src}`}
              titleId={titleId}
              animation={controlsMotion}
              getThumbnail={getCurrentThumbnail}
              hasMultiple={hasMultiple}
              counterLabel={t("canop.lightbox.counter", {
                current: currentIndex + 1,
                total: items.length,
              })}
              closeLabel={t("canop.lightbox.close")}
              previousLabel={t("canop.lightbox.previous")}
              nextLabel={t("canop.lightbox.next")}
              onClose={onClose}
              onPrev={goPrev}
              onNext={goNext}
            />
          )}
        </AnimatePresence>
      </Box>
    </Modal>
  );
}
