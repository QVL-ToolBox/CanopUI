import MuiIconButton from "@mui/material/IconButton";
import { squircleFill, squircleSurface } from "../../squircle";
import { useModeColor, type ModeColor } from "../../theme/useModeColor";
import type { MouseEventHandler, PointerEventHandler, Ref } from "react";
import { Icon, type CanopIconName, type CanopIconSize } from "../Icon";
import { Spinner } from "../Spinner";
import { hoverOrKeyboardFocus } from "../../interaction";
import { OptionalTooltip } from "../_shared/OptionalTooltip";
import { useIconActionButton, type CanopIconActionButtonType } from "./useIconActionButton";

export type { CanopIconActionButtonType };

export type CanopIconActionButtonVariant = "default" | "danger" | "secondary" | "accent";

export interface CanopIconActionButtonProps {
  icon: CanopIconName;
  variant?: CanopIconActionButtonVariant;
  size?: string;
  iconSize?: CanopIconSize;
  type?: CanopIconActionButtonType;
  disabled?: boolean;
  loading?: boolean;
  tooltip?: boolean | string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  onMouseDown?: MouseEventHandler<HTMLButtonElement>;
  onPointerDown?: PointerEventHandler<HTMLButtonElement>;
  ariaLabel: string;
  ref?: Ref<HTMLButtonElement>;
  [dataAttribute: `data-${string}`]: string | number | boolean | undefined;
}

type VariantColors = Record<CanopIconActionButtonVariant, string>;

const WHITE = "var(--canop-palette-common-white)";
const SECONDARY_MAIN = "var(--canop-palette-secondary-main)";
const SECONDARY_DARK = "var(--canop-palette-secondary-dark)";

function bgFor(modeColor: ModeColor): VariantColors {
  return {
    default: "primary.main",
    danger: "error.main",
    secondary: modeColor(SECONDARY_DARK, SECONDARY_MAIN),
    accent: "accent.main",
  };
}

function hoverBgFor(modeColor: ModeColor): VariantColors {
  return {
    default: "primary.dark",
    danger: "error.dark",
    secondary: modeColor(SECONDARY_MAIN, SECONDARY_DARK),
    accent: "accent.dark",
  };
}

function fgFor(modeColor: ModeColor): VariantColors {
  return {
    default: modeColor(WHITE, "var(--canop-palette-primary-contrastText)"),
    danger: "common.white",
    secondary: modeColor(WHITE, "var(--canop-palette-secondary-contrastText)"),
    accent: "accent.contrastText",
  };
}

export function IconActionButton({
  icon,
  variant = "default",
  size = "2.5rem",
  iconSize = "md",
  type = "button",
  disabled = false,
  loading = false,
  tooltip,
  onClick,
  onMouseDown,
  onPointerDown,
  ariaLabel,
  ref,
  ...dataAttributes
}: CanopIconActionButtonProps) {
  const modeColor = useModeColor();
  const bgMap = bgFor(modeColor);
  const hoverBgMap = hoverBgFor(modeColor);
  const fgMap = fgFor(modeColor);
  const restBg = disabled ? "var(--canop-palette-action-disabledBackground)" : bgMap[variant];
  const { tooltipTitle, tooltipDescribesButton, ariaBusy, spinnerSize, buttonType, handleClick } =
    useIconActionButton({
      ariaLabel,
      tooltip,
      disabled,
      loading,
      iconSize,
      type,
      onClick,
    });

  return (
    <OptionalTooltip title={tooltipTitle} describeChild={tooltipDescribesButton}>
      <MuiIconButton
        {...dataAttributes}
        ref={ref}
        type={buttonType}
        onClick={handleClick}
        onMouseDown={onMouseDown}
        onPointerDown={onPointerDown}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-busy={ariaBusy}
        sx={{
          width: size,
          height: size,
          ...squircleSurface({
            shape: "circle",
            radius: `calc(${size} * 0.5)`,
            background: restBg,
          }),
          color: disabled ? "action.disabled" : fgMap[variant],
          transition: "all 0.15s",
          [hoverOrKeyboardFocus()]: squircleFill(hoverBgMap[variant]),
          ...(loading && { cursor: "progress" }),
        }}
      >
        {loading ? (
          <Spinner size={spinnerSize} color="inherit" />
        ) : (
          <Icon name={icon} size={iconSize} variant="solid" />
        )}
      </MuiIconButton>
    </OptionalTooltip>
  );
}
