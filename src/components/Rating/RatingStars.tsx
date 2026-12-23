import MuiRating from "@mui/material/Rating";
import { Icon, type CanopIconSize } from "../Icon";
import { paletteColorVar } from "../_shared/paletteColorVar";
import { ratingCascadeSx } from "./ratingCascadeSx";
import { RATING_PRECISION, type CanopRatingColor } from "./ratingHelpers";
import { useRatingCascade } from "./useRatingCascade";

interface RatingStarsProps {
  value: number;
  max: number;
  size: CanopIconSize;
  color: CanopRatingColor;
  ariaLabel: string;
  animateOnMount: boolean;
}

export function RatingStars({
  value,
  max,
  size,
  color,
  ariaLabel,
  animateOnMount,
}: RatingStarsProps) {
  const filledColor = paletteColorVar[color];
  const emptyColor = `color-mix(in srgb, ${filledColor} 26%, transparent)`;
  const cascade = useRatingCascade({ value, animateOnMount });
  const star = <Icon name="star" variant="solid" size={size} />;

  return (
    <MuiRating
      value={value}
      max={max}
      precision={RATING_PRECISION}
      readOnly
      icon={star}
      emptyIcon={star}
      getLabelText={() => ariaLabel}
      sx={[
        {
          "& .MuiRating-iconFilled": {
            color: filledColor,
          },
          "& .MuiRating-iconEmpty": {
            color: emptyColor,
          },
          "& .MuiRating-icon svg": {
            flexShrink: 0,
          },
        },
        ratingCascadeSx(cascade, filledColor, emptyColor),
      ]}
    />
  );
}
