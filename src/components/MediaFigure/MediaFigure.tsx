import Box from "@mui/material/Box";
import type { HTMLAttributeReferrerPolicy } from "react";
import { MediaFigureCredit } from "./MediaFigureCredit";
import { MediaFigureError } from "./MediaFigureError";
import {
  mediaFigureFrameSx,
  mediaFigureImageSx,
  mediaFigureLoadingSx,
  mediaFigureRootSx,
} from "./mediaFigureSx";
import type {
  CanopMediaAttribution,
  CanopMediaFigureLoading,
  CanopMediaFigureRatio,
  CanopMediaFigureVariant,
} from "./mediaFigureTypes";
import { useMediaFigureImage } from "./useMediaFigureImage";

export type {
  CanopMediaAttribution,
  CanopMediaFigureLoading,
  CanopMediaFigureRatio,
  CanopMediaFigureVariant,
};

export interface CanopMediaFigureProps {
  src: string;
  alt: string;
  variant?: CanopMediaFigureVariant;
  aspectRatio?: CanopMediaFigureRatio;
  attribution?: CanopMediaAttribution;
  showAttribution?: boolean;
  loading?: CanopMediaFigureLoading;
  referrerPolicy?: HTMLAttributeReferrerPolicy;
  animated?: boolean;
}

export function MediaFigure({
  src,
  alt,
  variant = "photo",
  aspectRatio = "4 / 3",
  attribution,
  showAttribution = true,
  loading = "lazy",
  referrerPolicy = "no-referrer",
  animated = true,
}: CanopMediaFigureProps) {
  const image = useMediaFigureImage(src);

  return (
    <Box
      component="figure"
      aria-busy={image.status === "loading"}
      data-status={image.status}
      sx={mediaFigureRootSx}
    >
      <Box sx={mediaFigureFrameSx(aspectRatio)}>
        {image.status === "loading" ? <Box aria-hidden sx={mediaFigureLoadingSx} /> : null}
        {image.status === "error" ? (
          <MediaFigureError alt={alt} onRetry={image.retry} />
        ) : (
          <Box
            key={image.imageKey}
            ref={image.captureCachedImage}
            component="img"
            src={src}
            alt={alt}
            draggable={false}
            loading={loading}
            referrerPolicy={referrerPolicy}
            decoding="async"
            onLoad={image.handleLoad}
            onError={image.handleError}
            sx={mediaFigureImageSx(variant, image.status === "loaded")}
          />
        )}
      </Box>
      {attribution && showAttribution ? (
        <MediaFigureCredit attribution={attribution} animated={animated} />
      ) : null}
    </Box>
  );
}
