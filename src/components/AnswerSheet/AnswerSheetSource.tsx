import { useTranslation } from "../../i18n";
import { Icon } from "../Icon";
import { Link } from "../Link";
import { Stack } from "../Stack";
import { Text } from "../Text";
import { safeHttpUrl } from "../_shared/safeHttpUrl";

export interface CanopAnswerSource {
  label: string;
  href?: string;
}

export interface AnswerSheetSourceProps {
  source: CanopAnswerSource;
}

export function AnswerSheetSource({ source }: AnswerSheetSourceProps) {
  const { t } = useTranslation();
  const href = safeHttpUrl(source.href);

  return (
    <Stack direction="row" gap="xs" alignItems="center">
      <Icon name="bookOpen" size="xs" color="neutral" />
      <Text variant="body-sm" tone="muted">
        {t("canop.answerSheet.source")}{" "}
        {href ? (
          <Link href={href} external size="small">
            {source.label}
          </Link>
        ) : (
          <Text as="span" variant="body-sm" weight="semibold">
            {source.label}
          </Text>
        )}
      </Text>
    </Stack>
  );
}
