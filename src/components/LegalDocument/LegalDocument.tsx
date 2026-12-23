import type { ReactNode } from "react";
import { Feedback } from "../Feedback";
import type { CanopHeadingLevel } from "../Heading";
import { Stack } from "../Stack";
import { LegalDocumentSection } from "./LegalDocumentSection";

export interface CanopLegalSection {
  key: string;
  title: string;
  content: ReactNode;
}

export interface CanopLegalDocumentProps {
  notice?: string;
  sections: readonly CanopLegalSection[];
  headingLevel?: CanopHeadingLevel;
}

/** Corps d'une page légale. Le titre de la page revient à `PageContent`, les textes à l'appelant. */
export function LegalDocument({ notice, sections, headingLevel = 3 }: CanopLegalDocumentProps) {
  return (
    <Stack gap="lg">
      {notice ? <Feedback severity="info">{notice}</Feedback> : null}
      {sections.map(({ key, title, content }) => (
        <LegalDocumentSection key={key} title={title} headingLevel={headingLevel}>
          {content}
        </LegalDocumentSection>
      ))}
    </Stack>
  );
}
