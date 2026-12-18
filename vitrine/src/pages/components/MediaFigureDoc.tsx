import { DemoCard } from "../../kit/DemoCard";
import { DocPage } from "../../kit/DocPage";
import { DocSection } from "../../kit/DocSection";
import { PropsTable, type PropRow } from "../../kit/PropsTable";
import { useDocLocale } from "../../i18n/useDocLocale";
import { CreditRevealDemo } from "./mediaFigure/CreditRevealDemo";
import { mediaFigureDocTexts } from "./mediaFigure/mediaFigureDocTexts";
import { MediaStatesDemo } from "./mediaFigure/MediaStatesDemo";

const importCode = `import { MediaFigure } from "@canop/ui";`;

const statesCode = `<MediaFigure src={panneau.url} alt={panneau.alt} variant="illustration" />
<MediaFigure src={photo.url} alt={photo.alt} attribution={photo.credit} />`;

const creditCode = `<MediaFigure
  src={question.image}
  alt={question.alt}
  aspectRatio="16 / 9"
  attribution={{
    author: "Jeanne Martin",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  }}
  showAttribution={answered}
/>`;

export default function MediaFigureDoc() {
  const t = mediaFigureDocTexts[useDocLocale()];

  const rows: PropRow[] = [
    { name: "src", type: "string", required: true, description: t.props.src },
    { name: "alt", type: "string", required: true, description: t.props.alt },
    {
      name: "variant",
      type: '"photo" | "illustration"',
      defaultValue: '"photo"',
      description: t.props.variant,
    },
    {
      name: "aspectRatio",
      type: "`${number} / ${number}`",
      defaultValue: '"4 / 3"',
      description: t.props.aspectRatio,
    },
    {
      name: "attribution",
      type: "{ author: string; license: string; sourceUrl?: string; licenseUrl?: string }",
      description: t.props.attribution,
    },
    {
      name: "showAttribution",
      type: "boolean",
      defaultValue: "true",
      description: t.props.showAttribution,
    },
    {
      name: "loading",
      type: '"lazy" | "eager"',
      defaultValue: '"lazy"',
      description: t.props.loading,
    },
    {
      name: "referrerPolicy",
      type: "ReferrerPolicy",
      defaultValue: '"no-referrer"',
      description: t.props.referrerPolicy,
    },
    { name: "animated", type: "boolean", defaultValue: "true", description: t.props.animated },
  ];

  return (
    <DocPage title="MediaFigure" intro={t.intro} importCode={importCode}>
      <DocSection title={t.sections.states}>
        <DemoCard
          title={t.statesTitle}
          description={t.statesDescription}
          code={statesCode}
          align="stretch"
        >
          <MediaStatesDemo labels={t.states} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.credit}>
        <DemoCard
          title={t.creditTitle}
          description={t.creditDescription}
          code={creditCode}
          align="stretch"
        >
          <CreditRevealDemo labels={t.credit} />
        </DemoCard>
      </DocSection>

      <DocSection title={t.sections.api}>
        <PropsTable title="<MediaFigure />" rows={rows} />
      </DocSection>
    </DocPage>
  );
}
