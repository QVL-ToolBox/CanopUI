import Box from "@mui/material/Box";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  Button,
  Card,
  Icon,
  sharedElement,
  Stack,
  Text,
  useSharedElementTransition,
} from "@canop/ui";
import { useDocLocale } from "../../../i18n/useDocLocale";
import type { AnimationDemo } from "./animationDemo";

interface Project {
  id: string;
  title: string;
  summary: string;
  details: string;
}

interface ProjectListProps {
  projects: Project[];
  onOpen: (id: string) => void;
}

interface ProjectDetailProps {
  project: Project;
  backLabel: string;
  onBack: () => void;
}

interface UseProjectNavigationResult {
  screenRef: RefObject<HTMLDivElement | null>;
  openedId: string | null;
  open: (id: string) => void;
  close: () => void;
}

const labels: Record<"fr" | "en", { back: string; projects: Project[] }> = {
  fr: {
    back: "Retour",
    projects: [
      {
        id: "garden",
        title: "Potager",
        summary: "Six bacs à planter.",
        details:
          "Les bacs sont montés et la terre est livrée. Il reste à choisir les semis, à installer l'arrosage goutte à goutte et à pailler avant les premières chaleurs.",
      },
      {
        id: "workshop",
        title: "Atelier",
        summary: "Un établi à finir.",
        details:
          "Le plateau est collé et poncé. Il reste à fixer l'étau, à passer deux couches d'huile et à ranger les outils sur le panneau mural.",
      },
      {
        id: "library",
        title: "Bibliothèque",
        summary: "Trois murs d'étagères.",
        details:
          "Les montants sont posés sur les trois murs. Il reste à couper les tablettes, à éclairer les niches et à trier les livres par pièce.",
      },
    ],
  },
  en: {
    back: "Back",
    projects: [
      {
        id: "garden",
        title: "Vegetable garden",
        summary: "Six beds to plant.",
        details:
          "The beds are built and the soil is delivered. Next come the seedlings, the drip watering and a layer of mulch before the first hot days.",
      },
      {
        id: "workshop",
        title: "Workshop",
        summary: "One bench to finish.",
        details:
          "The top is glued and sanded. Next come the vice, two coats of oil and the wall panel for the tools.",
      },
      {
        id: "library",
        title: "Library",
        summary: "Three walls of shelves.",
        details:
          "The uprights are fixed on all three walls. Next come the shelves, the lighting and sorting the books by room.",
      },
    ],
  },
};

function useProjectNavigation(): UseProjectNavigationResult {
  const screenRef = useRef<HTMLDivElement>(null);
  const lastOpenedId = useRef<string | null>(null);
  const [openedId, setOpenedId] = useState<string | null>(null);
  const transitionTo = useSharedElementTransition();

  useEffect(() => {
    if (lastOpenedId.current === null) return;
    const target = openedId === null ? `[data-project="${lastOpenedId.current}"]` : "button";
    screenRef.current?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
  }, [openedId]);

  return {
    screenRef,
    openedId,
    open: (id) => {
      lastOpenedId.current = id;
      transitionTo(id, () => setOpenedId(id));
    },
    close: () => {
      if (openedId !== null) transitionTo(openedId, () => setOpenedId(null));
    },
  };
}

function ProjectList({ projects, onOpen }: ProjectListProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(12rem, 100%), 1fr))",
        gap: "1rem",
      }}
    >
      {projects.map(({ id, title, summary }) => (
        <Card
          key={id}
          {...sharedElement(id)}
          data-project={id}
          variant="interactive"
          title={title}
          onClick={() => onOpen(id)}
        >
          <Text tone="muted">{summary}</Text>
        </Card>
      ))}
    </Box>
  );
}

function ProjectDetail({ project, backLabel, onBack }: ProjectDetailProps) {
  return (
    <Card {...sharedElement(project.id)} title={project.title}>
      <Stack gap="md" alignItems="start">
        <Text tone="muted">{project.summary}</Text>
        <Text>{project.details}</Text>
        <Button
          variant="tonal"
          size="small"
          onClick={onBack}
          startIcon={<Icon name="arrowLeft" size="xs" />}
        >
          {backLabel}
        </Button>
      </Stack>
    </Card>
  );
}

function CardToDetailDemo() {
  const { back, projects } = labels[useDocLocale()];
  const { screenRef, openedId, open, close } = useProjectNavigation();
  const opened = projects.find(({ id }) => id === openedId);

  return (
    <Box ref={screenRef} sx={{ width: "100%", minHeight: { xs: "26rem", md: "16rem" } }}>
      {opened ? (
        <ProjectDetail project={opened} backLabel={back} onBack={close} />
      ) : (
        <ProjectList projects={projects} onOpen={open} />
      )}
    </Box>
  );
}

export const demo: AnimationDemo = {
  number: 17,
  title: { fr: "Carte qui devient sa page", en: "Card turning into its page" },
  ticket: 488,
  gesture: {
    fr: "Cliquez sur une carte pour l'ouvrir, puis sur Retour pour la voir reprendre sa place.",
    en: "Click a card to open it, then Back to watch it return to its place.",
  },
  Component: CardToDetailDemo,
};
