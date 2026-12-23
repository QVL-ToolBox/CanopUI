import { DescriptionList, Stack, Text } from "@canop/ui";
import type { LegalPageSection } from "./useLegalPage";

type LegalSectionBodyProps = Pick<LegalPageSection, "intro" | "facts">;

export function LegalSectionBody({ intro, facts }: LegalSectionBodyProps) {
  return (
    <Stack gap="md">
      <Text>{intro}</Text>
      {facts.length > 0 ? (
        <DescriptionList
          items={facts.map(({ label, text }) => ({ label, value: <Text>{text}</Text> }))}
        />
      ) : null}
    </Stack>
  );
}
