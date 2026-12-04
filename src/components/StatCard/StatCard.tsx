import { motion } from "framer-motion";
import Stack from "@mui/material/Stack";
import type { ReactNode } from "react";
import { useEnterAnimation } from "../../motion";
import { Card, type CanopCardTone } from "../Card";
import type { CanopIconColor, CanopIconName } from "../Icon";
import { statCardFillSx } from "./statCardFillSx";
import { StatCardHeader } from "./StatCardHeader";
import { StatCardTail } from "./StatCardTail";
import { StatCardValue } from "./StatCardValue";
import { StatCardVariation } from "./StatCardVariation";
import { useStatCard, type CanopStatCardTrend, type CanopStatCardVariant } from "./useStatCard";
import { useStatValue } from "./useStatValue";

export type { CanopStatCardTrend, CanopStatCardVariant };

const MotionStack = motion.create(Stack);

export interface CanopStatCardProps {
  label: string;
  value: string | number;
  formatValue?: (value: number) => string;
  unit?: string;
  variation?: number;
  variationLabel?: string;
  formatVariation?: (variation: number) => string;
  icon?: CanopIconName;
  iconColor?: CanopIconColor;
  positiveIsGood?: boolean;
  animated?: boolean;
  variant?: CanopStatCardVariant;
  tone?: CanopCardTone;
  footer?: ReactNode;
  fill?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function StatCard({
  label,
  value,
  formatValue,
  unit,
  variation,
  variationLabel,
  formatVariation,
  icon,
  iconColor,
  positiveIsGood = true,
  animated = true,
  variant = "stat",
  tone = "neutral",
  footer,
  fill = false,
  onClick,
  ariaLabel,
}: CanopStatCardProps) {
  const isFrosted = variant === "frosted";
  const { hasVariation, trend, variationColor, variationText } = useStatCard({
    variation,
    positiveIsGood,
    variant,
    formatVariation,
  });
  const { shown, spoken, isNumeric } = useStatValue({ value, formatValue, animated });
  const enter = useEnterAnimation({ direction: "up", distance: "0.5rem", disabled: !animated });

  return (
    <Card
      variant={variant}
      tone={tone}
      fill={fill}
      onClick={isFrosted ? undefined : onClick}
      ariaLabel={ariaLabel}
    >
      <MotionStack
        spacing={isFrosted ? 3 : 1.5}
        initial={enter.initial}
        animate={enter.animate}
        transition={enter.transition}
        sx={fill ? statCardFillSx : undefined}
      >
        <StatCardHeader label={label} icon={icon} iconColor={iconColor} variant={variant} />
        <StatCardValue
          shown={shown}
          spoken={spoken}
          isNumeric={isNumeric}
          unit={unit}
          variant={variant}
        />
        <StatCardTail
          fill={fill}
          footer={footer}
          variation={
            hasVariation ? (
              <StatCardVariation
                variant={variant}
                trend={trend}
                color={variationColor}
                text={variationText}
                label={variationLabel}
              />
            ) : null
          }
        />
      </MotionStack>
    </Card>
  );
}
