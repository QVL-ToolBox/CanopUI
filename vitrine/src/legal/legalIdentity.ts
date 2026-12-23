import identityFile from "../../legal.json";

export interface LegalIdentity {
  editor: {
    name: string;
    address: string;
    legalForm?: string;
    shareCapital?: string;
    registration?: string;
    vat?: string;
  };
  contact: { email: string; phone?: string };
  publicationDirector: string;
  host: { name: string; address: string; contact: string };
}

export type LegalBlockKey = "editor" | "contact" | "publicationDirector" | "host";

export interface LegalBlock {
  key: LegalBlockKey;
  text: string | undefined;
}

const PLACEHOLDER = /[àa]\s+compl[ée]ter/iu;

export const legalIdentity: LegalIdentity = identityFile;

export function publishedValue(value: string | undefined): string | undefined {
  const text = value?.normalize("NFC").trim();
  return text && !PLACEHOLDER.test(text) ? text : undefined;
}

function publishedText(
  required: readonly string[],
  optional: readonly (string | undefined)[] = [],
): string | undefined {
  const values = required.map(publishedValue);
  if (values.includes(undefined)) return undefined;
  return [...values, ...optional.map(publishedValue)].filter(Boolean).join(", ");
}

export function legalBlocks({
  editor,
  contact,
  publicationDirector,
  host,
}: LegalIdentity): readonly LegalBlock[] {
  return [
    {
      key: "editor",
      text: publishedText(
        [editor.name, editor.address],
        [editor.legalForm, editor.shareCapital, editor.registration, editor.vat],
      ),
    },
    { key: "contact", text: publishedText([contact.email], [contact.phone]) },
    { key: "publicationDirector", text: publishedText([publicationDirector]) },
    { key: "host", text: publishedText([host.name, host.address, host.contact]) },
  ];
}
