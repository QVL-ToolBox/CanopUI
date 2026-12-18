import {
  Button,
  Card,
  PageContent,
  PageScaffold,
  type CanopNavbarItem,
  type CanopPageHeaderInfo,
} from "@canop/ui";
import { DemoScreen } from "../../../kit/DemoScreen";
import { useMobileHeaderDemo } from "./useMobileHeaderDemo";

const SCREEN_HEIGHT = "40rem";

const tabs: CanopNavbarItem[] = [
  { label: "Accueil", icon: "home", href: "/accueil" },
  { label: "Trajets", icon: "car", href: "/trajets" },
  { label: "Défis", icon: "award", href: "/defis" },
  { label: "Profil", icon: "user", href: "/profil" },
];

const headerInfo: CanopPageHeaderInfo[] = [
  { id: "streak", label: "12 jours", icon: "fire", ariaLabel: "Série de 12 jours" },
  { id: "xp", label: "1 480 XP", icon: "star", ariaLabel: "1 480 points d'expérience" },
];

export interface PageScaffoldMobileHeaderDemoProps {
  startLabel: string;
  stopLabel: string;
  hint: string;
}

export function PageScaffoldMobileHeaderDemo({
  startLabel,
  stopLabel,
  hint,
}: PageScaffoldMobileHeaderDemoProps) {
  const { activeHref, navigate, sessionRunning, toggleSession } = useMobileHeaderDemo("/accueil");

  return (
    <DemoScreen height={SCREEN_HEIGHT}>
      <PageScaffold
        height="100%"
        mainElement="div"
        navbarTitle="Roadeo"
        navbarTitleLevel="text"
        title="Accueil"
        titleLevel="text"
        headerInfo={headerInfo}
        hideMobileNavigation={sessionRunning}
        activeHref={activeHref}
        onNavigate={navigate}
        items={tabs}
      >
        <PageContent>
          <Card title={activeHref}>{hint}</Card>
          <Button variant={sessionRunning ? "secondary" : "primary"} onClick={toggleSession}>
            {sessionRunning ? stopLabel : startLabel}
          </Button>
        </PageContent>
      </PageScaffold>
    </DemoScreen>
  );
}
