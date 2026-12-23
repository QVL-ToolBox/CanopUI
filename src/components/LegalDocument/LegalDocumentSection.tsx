import type { ReactNode } from "react";
import { Heading, type CanopHeadingLevel } from "../Heading";
import { Stack } from "../Stack";

export interface LegalDocumentSectionProps {
  title: string;
  headingLevel: CanopHeadingLevel;
  children: ReactNode;
}

export function LegalDocumentSection({ title, headingLevel, children }: LegalDocumentSectionProps) {
  return (
    <Stack as="section" gap="sm">
      <Heading level={headingLevel} size={5}>
        {title}
      </Heading>
      {children}
    </Stack>
  );
}
