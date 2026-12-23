import { Card, LegalDocument, Stack } from "@canop/ui";
import { DocPageHeader } from "../kit/DocPageHeader";
import { LegalSectionBody } from "./LegalSectionBody";
import { useLegalPage } from "./useLegalPage";

export function LegalPage() {
  const { locale, title, intro, sections } = useLegalPage();

  return (
    <article lang={locale}>
      <Stack gap="lg" alignItems="stretch">
        <DocPageHeader title={title} intro={intro} breadcrumb={[]} />
        <Card>
          <LegalDocument
            headingLevel={2}
            sections={sections.map(({ key, title: sectionTitle, intro: sectionIntro, facts }) => ({
              key,
              title: sectionTitle,
              content: <LegalSectionBody intro={sectionIntro} facts={facts} />,
            }))}
          />
        </Card>
      </Stack>
    </article>
  );
}
