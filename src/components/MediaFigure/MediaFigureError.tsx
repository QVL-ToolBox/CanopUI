import Box from "@mui/material/Box";
import { useTranslation } from "../../i18n";
import { Button } from "../Button";
import { Icon } from "../Icon";
import { Text } from "../Text";
import { mediaFigureErrorSx } from "./mediaFigureSx";

export interface MediaFigureErrorProps {
  alt: string;
  onRetry: () => void;
}

export function MediaFigureError({ alt, onRetry }: MediaFigureErrorProps) {
  const { t } = useTranslation();

  return (
    <Box sx={mediaFigureErrorSx}>
      <Icon name="image" size="md" color="neutral" />
      <Text variant="body-sm" weight="semibold" align="center">
        {t("canop.mediaFigure.error")}
      </Text>
      <Text variant="caption" tone="muted" align="center" lines={2}>
        {alt}
      </Text>
      <Button variant="tonal" onClick={onRetry} startIcon={<Icon name="refresh" size="xs" />}>
        {t("canop.mediaFigure.retry")}
      </Button>
    </Box>
  );
}
