import { BulletList, LegalDocument, Text } from "@canop/ui";
import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";

const importCode = `import { LegalDocument } from "@canop/ui";`;

const baseCode = `<PageContent title="Cookies">
  <LegalDocument
    notice="Version du 1er janvier 2027"
    sections={[
      { key: "intro", title: "À quoi sert cette page", content: <Text>…</Text> },
      { key: "list", title: "Éléments enregistrés", content: <BulletList items={items} /> },
    ]}
  />
</PageContent>`;

const fr = {
  intro:
    "Le gabarit commun des pages légales : un encart d'information facultatif, puis des sections titrées. Il ne fournit aucun texte et n'affiche pas le titre de la page, que PageContent porte déjà.",
  sections: { base: "Utilisation", api: "API", section: "CanopLegalSection" },
  demo: {
    title: "Encart et sections",
    description:
      "Le contenu d'une section est libre : paragraphe, liste ou tout autre composant. Les textes ci-dessous sont des exemples de mise en page.",
    notice: "Version d'exemple",
    first: "Première section",
    firstBody: "Le texte de la section, fourni par l'application.",
    second: "Section avec une liste",
    items: ["Premier élément", "Deuxième élément", "Troisième élément"],
  },
  props: {
    sections: "Sections du document, dans l'ordre d'affichage.",
    notice: "Message affiché dans un encart en tête du document, par exemple la version du texte.",
    headingLevel:
      "Niveau sémantique des titres de section. La taille affichée ne change pas. À choisir selon le titre qui précède dans la page.",
  },
  section: {
    key: "Identifiant stable de la section.",
    title: "Titre de la section.",
    content: "Contenu libre de la section.",
  },
};

const en: typeof fr = {
  intro:
    "The shared template for legal pages: an optional information notice, then titled sections. It provides no text and does not show the page title, which PageContent already carries.",
  sections: { base: "Usage", api: "API", section: "CanopLegalSection" },
  demo: {
    title: "Notice and sections",
    description:
      "A section takes any content: a paragraph, a list or any other component. The texts below are layout examples.",
    notice: "Sample version",
    first: "First section",
    firstBody: "The section text, provided by the application.",
    second: "Section with a list",
    items: ["First item", "Second item", "Third item"],
  },
  props: {
    sections: "Sections of the document, in display order.",
    notice: "Message shown in a notice at the top of the document, for instance the text version.",
    headingLevel:
      "Semantic level of the section headings. The displayed size does not change. Choose it from the heading that comes before in the page.",
  },
  section: {
    key: "Stable identifier of the section.",
    title: "Section title.",
    content: "Free content of the section.",
  },
};

const texts = { fr, en };

export default function LegalDocumentDoc() {
  const t = texts[useDocLocale()];

  const propRows: PropRow[] = [
    {
      name: "sections",
      type: "readonly CanopLegalSection[]",
      required: true,
      description: t.props.sections,
    },
    { name: "notice", type: "string", description: t.props.notice },
    {
      name: "headingLevel",
      type: "1 | 2 | 3 | 4",
      defaultValue: "3",
      description: t.props.headingLevel,
    },
  ];

  const sectionRows: PropRow[] = [
    { name: "key", type: "string", required: true, description: t.section.key },
    { name: "title", type: "string", required: true, description: t.section.title },
    { name: "content", type: "ReactNode", required: true, description: t.section.content },
  ];

  return (
    <DocPage title="LegalDocument" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.base}>
        <DemoCard
          title={t.demo.title}
          description={t.demo.description}
          code={baseCode}
          align="stretch"
        >
          <LegalDocument
            notice={t.demo.notice}
            headingLevel={4}
            sections={[
              { key: "first", title: t.demo.first, content: <Text>{t.demo.firstBody}</Text> },
              {
                key: "second",
                title: t.demo.second,
                content: (
                  <BulletList items={t.demo.items.map((item) => ({ key: item, content: item }))} />
                ),
              },
            ]}
          />
        </DemoCard>
      </DocSection>
      <DocSection title={t.sections.api}>
        <PropsTable rows={propRows} />
      </DocSection>
      <DocSection title={t.sections.section}>
        <PropsTable rows={sectionRows} />
      </DocSection>
    </DocPage>
  );
}
