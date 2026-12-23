import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { useTranslation } from "../../i18n";
import { useCanopTheme, type CanopThemeMode } from "../../theme";
import type { CanopIconName } from "../Icon";
import { useReducedMotion } from "../../motion";
import { revealPageFrom } from "../../motion/circularReveal";
import { motionDurationSeconds } from "../../motion/motionTokens";
import { supportsViewTransitions } from "../../motion/viewTransition";

const THUMB_HEAD_START_MS = motionDurationSeconds.base * 1000;

const THEME_MODES = ["light", "dark"] as const;

const OPTION_ICONS: Record<CanopThemeMode, CanopIconName> = {
  light: "sun",
  dark: "moon",
};

const OPTION_LABEL_KEYS: Record<CanopThemeMode, string> = {
  light: "canop.themeToggle.light",
  dark: "canop.themeToggle.dark",
};

export interface CanopThemeToggleOptionModel {
  mode: CanopThemeMode;
  icon: CanopIconName;
  label: string;
  isActive: boolean;
}

export interface UseThemeToggleResult {
  toggleRef: RefObject<HTMLButtonElement | null>;
  groupLabel: string;
  options: CanopThemeToggleOptionModel[];
  activeIndex: number;
  isDark: boolean;
  reducedMotion: boolean;
  toggle: () => void;
  handleKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export function useThemeToggle(): UseThemeToggleResult {
  const { resolvedMode, setMode } = useCanopTheme();
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion();
  const [announcedMode, setAnnouncedMode] = useState<CanopThemeMode | null>(null);
  const shownMode = announcedMode ?? resolvedMode;
  const activeIndex = THEME_MODES.indexOf(shownMode);
  const isDark = shownMode === "dark";

  const toggleRef = useRef<HTMLButtonElement>(null);
  const requestedMode = useRef(resolvedMode);
  const pendingReveal = useRef<number | undefined>(undefined);

  useEffect(() => {
    requestedMode.current = resolvedMode;
    setAnnouncedMode(null);
  }, [resolvedMode]);

  useEffect(
    () => () => {
      if (pendingReveal.current === undefined) return;
      window.clearTimeout(pendingReveal.current);
      pendingReveal.current = undefined;
      setMode(requestedMode.current);
    },
    [setMode],
  );

  const requestMode = useCallback(
    (nextMode: CanopThemeMode) => {
      const applyLatestRequest = () => setMode(requestedMode.current);
      if (nextMode === requestedMode.current) {
        applyLatestRequest();
        return;
      }
      requestedMode.current = nextMode;
      window.clearTimeout(pendingReveal.current);
      const reveal = () => {
        pendingReveal.current = undefined;
        revealPageFrom({
          origin: toggleRef.current,
          update: () => {
            applyLatestRequest();
            setAnnouncedMode(null);
          },
          reduced: reducedMotion,
        });
      };
      if (reducedMotion || !toggleRef.current || !supportsViewTransitions()) {
        reveal();
        return;
      }
      setAnnouncedMode(nextMode);
      if (nextMode === resolvedMode) {
        pendingReveal.current = undefined;
        applyLatestRequest();
        return;
      }
      pendingReveal.current = window.setTimeout(reveal, THUMB_HEAD_START_MS);
    },
    [reducedMotion, resolvedMode, setMode],
  );

  const toggle = useCallback(
    () => requestMode(requestedMode.current === "dark" ? "light" : "dark"),
    [requestMode],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      let nextMode: CanopThemeMode;
      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "End":
          nextMode = "dark";
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "Home":
          nextMode = "light";
          break;
        default:
          return;
      }
      event.preventDefault();
      requestMode(nextMode);
    },
    [requestMode],
  );

  const options = THEME_MODES.map<CanopThemeToggleOptionModel>((mode) => ({
    mode,
    icon: OPTION_ICONS[mode],
    label: t(OPTION_LABEL_KEYS[mode]),
    isActive: mode === shownMode,
  }));

  return {
    toggleRef,
    groupLabel: t("canop.themeToggle.group"),
    options,
    activeIndex,
    isDark,
    reducedMotion,
    toggle,
    handleKeyDown,
  };
}
