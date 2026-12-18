import { Icon } from "../Icon";
import { Stack } from "../Stack";
import { Text } from "../Text";

interface XpBarHeaderProps {
  label?: string;
  displayText?: string;
  withXpIcon: boolean;
}

export function XpBarHeader({ label, displayText, withXpIcon }: XpBarHeaderProps) {
  if (!label && !displayText) return null;

  return (
    <Stack direction="row" gap="sm" alignItems="center" justifyContent="space-between">
      <Text variant="label" tone="muted" noWrap>
        {label ?? ""}
      </Text>
      {displayText ? (
        <Stack direction="row" gap="xs" alignItems="center">
          {withXpIcon ? <Icon name="lightning" variant="solid" size="xs" color="accent" /> : null}
          <Text variant="label" weight="bold" tabularNums noWrap>
            {displayText}
          </Text>
        </Stack>
      ) : null}
    </Stack>
  );
}
