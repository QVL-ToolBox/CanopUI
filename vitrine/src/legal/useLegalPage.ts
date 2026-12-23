import { useDocLocale, type DocLocale } from "../i18n/useDocLocale";
import { legalBlocks, legalIdentity, publishedValue } from "./legalIdentity";
import { legalTexts, type LegalFact } from "./legalTexts";

export interface LegalPageSection {
  key: string;
  title: string;
  intro: string;
  facts: readonly LegalFact[];
}

export interface LegalPageData {
  locale: DocLocale;
  title: string;
  intro: string;
  sections: readonly LegalPageSection[];
}

export function useLegalPage(): LegalPageData {
  const locale = useDocLocale();
  const { title, intro, contactReady, contactPending, notice, privacy, storage } =
    legalTexts[locale];
  const email = publishedValue(legalIdentity.contact.email);
  const contact = email ? contactReady(email) : contactPending;

  const blocks = legalBlocks(legalIdentity);
  const noticeFacts = blocks.flatMap(({ key, text }) =>
    text ? [{ label: notice.labels[key], text }] : [],
  );
  const noticeComplete = noticeFacts.length === blocks.length;

  return {
    locale,
    title,
    intro,
    sections: [
      {
        key: "notice",
        title: notice.title,
        intro: noticeComplete ? notice.ready : notice.pending,
        facts: noticeFacts,
      },
      {
        key: "privacy",
        title: privacy.title,
        intro: privacy.intro,
        facts: privacy.facts(contact),
      },
      { key: "storage", title: storage.title, intro: storage.intro, facts: storage.facts },
    ],
  };
}
