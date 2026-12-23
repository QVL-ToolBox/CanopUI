import Box from "@mui/material/Box";
import { useId, useState } from "react";
import { Button, Card, Icon, PageContent, Reveal, Stack, Text, usePageScroll } from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Chapter {
  title: string;
  text: string;
}

interface ChapterListProps {
  chapters: Chapter[];
  onOpen: (chapter: Chapter) => void;
}

interface ChapterPageProps {
  chapter: Chapter;
  onBack: () => void;
}

const labels = {
  fr: {
    top: "Haut de page",
    open: "Ouvrir",
    back: "Retour",
    chapters: [
      { title: "Printemps", text: "Les premières feuilles s'ouvrent et la lumière touche le sol." },
      { title: "Été", text: "La canopée se referme et garde la fraîcheur sous les branches." },
      { title: "Automne", text: "Les couleurs tournent, puis les feuilles nourrissent la terre." },
      { title: "Hiver", text: "Les arbres ralentissent et préparent leurs bourgeons." },
      { title: "Racines", text: "Sous la surface, les arbres échangent eau et nutriments." },
    ],
  },
  en: {
    top: "Back to top",
    open: "Open",
    back: "Back",
    chapters: [
      { title: "Spring", text: "The first leaves open and light reaches the forest floor." },
      { title: "Summer", text: "The canopy closes and keeps the air cool under the branches." },
      { title: "Autumn", text: "Colours turn, then the leaves feed the soil." },
      { title: "Winter", text: "Trees slow down and prepare their buds." },
      { title: "Roots", text: "Below the surface, trees trade water and nutrients." },
    ],
  },
};

function ChapterList({ chapters, onOpen }: ChapterListProps) {
  const t = labels[useDocLocale()];
  const anchor = useId();
  const { contentRef, scrollToTop, scrollToAnchor } = usePageScroll();

  return (
    <Box ref={contentRef}>
      <Stack gap="lg">
        <Stack direction="row" gap="xs" wrap>
          {chapters.map(({ title }) => (
            <Button
              key={title}
              variant="tonal"
              size="small"
              onClick={() => scrollToAnchor(`${anchor}-${title}`)}
            >
              {title}
            </Button>
          ))}
        </Stack>
        {chapters.map((chapter) => (
          <Box key={chapter.title} id={`${anchor}-${chapter.title}`}>
            <Reveal>
              <Card title={chapter.title}>
                <Stack gap="md" alignItems="start">
                  <Text>{chapter.text}</Text>
                  <Button variant="tonal" size="small" onClick={() => onOpen(chapter)}>
                    {t.open}
                  </Button>
                </Stack>
              </Card>
            </Reveal>
          </Box>
        ))}
        <Button
          variant="tonal"
          size="small"
          onClick={scrollToTop}
          startIcon={<Icon name="arrowUp" size="xs" />}
        >
          {t.top}
        </Button>
      </Stack>
    </Box>
  );
}

function ChapterPage({ chapter, onBack }: ChapterPageProps) {
  const t = labels[useDocLocale()];
  return (
    <Stack gap="md" alignItems="start">
      <Button
        variant="tonal"
        size="small"
        onClick={onBack}
        startIcon={<Icon name="arrowLeft" size="xs" />}
      >
        {t.back}
      </Button>
      <Text variant="lead">{chapter.title}</Text>
      <Text>{chapter.text}</Text>
    </Stack>
  );
}

function PageScrollDemo() {
  const { chapters } = labels[useDocLocale()];
  const [visit] = useState(() => `page-scroll-demo-${Math.random()}`);
  const [opened, setOpened] = useState<Chapter | null>(null);

  return (
    <Box
      sx={{
        width: "100%",
        height: "24rem",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {opened ? (
        <PageContent key="chapter" skeleton={false}>
          <ChapterPage chapter={opened} onBack={() => setOpened(null)} />
        </PageContent>
      ) : (
        <PageContent key="list" skeleton={false} scrollKey={visit}>
          <ChapterList chapters={chapters} onOpen={setOpened} />
        </PageContent>
      )}
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 10,
  title: { fr: "Défilement doux des pages", en: "Smooth page scrolling" },
  ticket: 481,
  gesture: {
    fr: "Sautez à un chapitre, faites défiler, puis ouvrez une page et revenez : la position est retrouvée.",
    en: "Jump to a chapter, scroll around, then open a page and come back: your position is kept.",
  },
  Component: PageScrollDemo,
};
