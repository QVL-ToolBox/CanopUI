import MuiCard from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import { useForkRef } from "@mui/material/utils";
import type { ReactNode, Ref } from "react";
import { LiquidGlassLayers } from "../../liquidGlass/LiquidGlassLayers";
import type { CanopDataAttributes } from "../_shared/dataAttributes";
import { NestedSkeletonScope } from "../Skeleton/NestedSkeletonScope";
import { preventImageDragGhost } from "../../interaction/nativeGestures";
import { CardArrow } from "./CardArrow";
import {
  useCard,
  type CanopCardDensity,
  type CanopCardElevation,
  type CanopCardFlash,
  type CanopCardRadius,
  type CanopCardTone,
  type CanopCardVariant,
} from "./useCard";

export type {
  CanopCardDensity,
  CanopCardElevation,
  CanopCardFlash,
  CanopCardRadius,
  CanopCardTone,
  CanopCardVariant,
};

export interface CanopCardProps extends CanopDataAttributes {
  ref?: Ref<HTMLDivElement | HTMLAnchorElement>;
  "data-tone"?: never;
  variant?: CanopCardVariant;
  tone?: CanopCardTone;
  flash?: CanopCardFlash;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  radius?: CanopCardRadius;
  density?: CanopCardDensity;
  elevation?: CanopCardElevation;
  fill?: boolean;
  arrow?: boolean;
  onClick?: () => void;
  href?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function Card({
  ref,
  variant = "surface",
  tone = "neutral",
  flash,
  title,
  subtitle,
  actions,
  radius,
  density = "auto",
  elevation,
  fill = false,
  arrow = false,
  onClick,
  href,
  ariaLabel,
  children,
  ...dataAttributes
}: CanopCardProps) {
  const rootRef = useForkRef<HTMLDivElement | HTMLAnchorElement>(ref);
  const showsArrow = arrow && variant === "interactive";
  const hasHeader = Boolean(title) || showsArrow;
  const {
    rootSx,
    rootStyle,
    headerSx,
    contentSx,
    actionsSx,
    interactionProps,
    actionsProps,
    liquidGlass,
  } = useCard({
    variant,
    tone,
    flash,
    elevation,
    radius,
    density,
    fill,
    arrow: showsArrow,
    hasHeader,
    onClick,
    href,
  });

  return (
    <MuiCard
      {...dataAttributes}
      ref={rootRef}
      data-tone={tone}
      elevation={0}
      aria-label={ariaLabel}
      sx={rootSx}
      style={rootStyle}
      onDragStart={preventImageDragGhost}
      {...interactionProps}
    >
      {liquidGlass ? (
        <LiquidGlassLayers
          ref={liquidGlass.ref}
          params={liquidGlass.params}
          radius={liquidGlass.radius}
          filter={liquidGlass.filter}
        />
      ) : null}
      {hasHeader ? (
        <CardHeader
          title={title}
          subheader={subtitle}
          action={showsArrow ? <CardArrow /> : undefined}
          sx={headerSx}
        />
      ) : null}
      <CardContent sx={contentSx}>
        <NestedSkeletonScope surface="card" enabled titled={Boolean(title)}>
          {children}
        </NestedSkeletonScope>
      </CardContent>
      {actions ? (
        <CardActions sx={actionsSx} {...actionsProps}>
          {actions}
        </CardActions>
      ) : null}
    </MuiCard>
  );
}
