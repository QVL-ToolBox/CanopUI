import { useCallback, useState } from "react";

export type MediaFigureStatus = "loading" | "loaded" | "error";

export interface UseMediaFigureImageResult {
  status: MediaFigureStatus;
  imageKey: string;
  captureCachedImage: (image: HTMLImageElement | null) => void;
  handleLoad: () => void;
  handleError: () => void;
  retry: () => void;
}

interface ImageAttempt {
  src: string;
  attempt: number;
  status: MediaFigureStatus;
}

function attemptFor(state: ImageAttempt, src: string): ImageAttempt {
  return state.src === src ? state : { src, attempt: 0, status: "loading" };
}

function alreadyDecoded(image: HTMLImageElement): boolean {
  return image.complete && image.naturalWidth > 0;
}

export function useMediaFigureImage(src: string): UseMediaFigureImageResult {
  const [state, setState] = useState<ImageAttempt>({ src, attempt: 0, status: "loading" });
  const current = attemptFor(state, src);

  const settle = useCallback(
    (status: MediaFigureStatus) =>
      setState((previous) => ({ ...attemptFor(previous, src), status })),
    [src],
  );

  const handleLoad = useCallback(() => settle("loaded"), [settle]);
  const handleError = useCallback(() => settle("error"), [settle]);

  const captureCachedImage = useCallback(
    (image: HTMLImageElement | null) => {
      if (image && alreadyDecoded(image)) settle("loaded");
    },
    [settle],
  );

  const retry = useCallback(
    () =>
      setState((previous) => {
        const { attempt } = attemptFor(previous, src);
        return { src, attempt: attempt + 1, status: "loading" };
      }),
    [src],
  );

  return {
    status: current.status,
    imageKey: `${current.src}#${current.attempt}`,
    captureCachedImage,
    handleLoad,
    handleError,
    retry,
  };
}
