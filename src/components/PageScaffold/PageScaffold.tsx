import Box from "@mui/material/Box";
import { motion } from "framer-motion";
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { useTranslation } from "../../i18n";
import { LegalLinksDisplayContext } from "../LegalLinks/legalLinksDisplay";
import { Link } from "../Link";
import {
  Navbar,
  type CanopMobileFooterPlacement,
  type CanopNavbarItem,
  type CanopNavbarTitleLevel,
} from "../Navbar";
import type { CanopBackgroundTone } from "../_shared/backgroundTone";
import type { CanopMainElement } from "../_shared/mainElement";
import { PageFooter } from "../_shared/PageFooter";
import { PageFooterContext, usePageFooterSlot } from "../_shared/pageFooterSlot";
import { bleedThroughPageBottom } from "../_shared/pageBottomInset";
import type { CanopTitleLevel } from "../_shared/titleLevel";
import { PageBackdrop, type CanopPageBackground } from "./PageBackdrop";
import { PageHeader } from "./PageHeader";
import { PageHeaderLight } from "./PageHeaderLight";
import type { CanopPageHeaderInfo } from "./pageHeaderInfo";
import { DEFAULT_PAGE_HEADER_VARIANT, type CanopPageHeaderVariant } from "./pageHeaderVariant";
import { PageSeasonalBackdrop } from "./PageSeasonalBackdrop";
import { RouteBoundary } from "./RouteBoundary";
import { usePageScaffold, type CanopActionsPlacement } from "./usePageScaffold";

export type {
  CanopPageBackground,
  CanopActionsPlacement,
  CanopPageHeaderInfo,
  CanopPageHeaderVariant,
};

export interface CanopPageScaffoldProps {
  title?: string;
  titleLevel?: CanopTitleLevel;
  subtitle?: string;
  headerActions?: ReactNode;
  headerInfo?: CanopPageHeaderInfo[];
  headerVariant?: CanopPageHeaderVariant;
  hideMobileNavigation?: boolean;
  navbarTitle?: string;
  navbarTitleLevel?: CanopNavbarTitleLevel;
  items: CanopNavbarItem[];
  activeHref?: string;
  onNavigate?: (href: string) => void;
  userName?: string;
  onLogout?: () => void;
  footer?: ReactNode;
  settingsFooter?: ReactNode;
  sidebarWidget?: ReactNode;
  infoHref?: string;
  supportHref?: string;
  height?: string;
  background?: CanopPageBackground;
  backgroundTone?: CanopBackgroundTone;
  backgroundAnimated?: boolean;
  mobileFooterPlacement?: CanopMobileFooterPlacement;
  actionsPlacement?: CanopActionsPlacement;
  mainElement?: CanopMainElement;
  skeleton?: boolean;
  children: ReactNode;
}

const foregroundStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  flex: 1,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

const headerItemStyle: CSSProperties = { flexShrink: 0 };

const contentItemStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
};

export function PageScaffold({
  title,
  titleLevel,
  subtitle,
  headerActions,
  headerInfo,
  headerVariant = DEFAULT_PAGE_HEADER_VARIANT,
  hideMobileNavigation = false,
  navbarTitle,
  navbarTitleLevel,
  items,
  activeHref,
  onNavigate,
  userName,
  onLogout,
  footer,
  settingsFooter,
  sidebarWidget,
  infoHref,
  supportHref,
  height,
  background = "canopy",
  backgroundTone = "primary",
  backgroundAnimated = true,
  mobileFooterPlacement = "settings",
  actionsPlacement = "header",
  mainElement,
  skeleton = true,
  children,
}: CanopPageScaffoldProps) {
  const {
    isMobile,
    footerOnPage,
    headerLayout,
    lightHeader,
    pageContext,
    inlineActions,
    floatingActions,
    enter,
    backdropAnimated,
  } = usePageScaffold({
    items,
    activeHref,
    headerActions,
    actionsPlacement,
    title,
    titleLevel,
    navbarTitle,
    navbarTitleLevel,
    backgroundAnimated,
  });
  const { t } = useTranslation();
  const pageFooter = useMemo(() => {
    if (!footerOnPage) {
      return footer && mobileFooterPlacement === "settings" ? (
        <LegalLinksDisplayContext.Provider value="pageButton">
          {footer}
        </LegalLinksDisplayContext.Provider>
      ) : undefined;
    }
    if (!footer && !supportHref) return undefined;
    return (
      <>
        {footer}
        {supportHref ? (
          <Link href={supportHref} size="small">
            {t("canop.navbar.reportBug")}
          </Link>
        ) : null}
      </>
    );
  }, [footer, footerOnPage, mobileFooterPlacement, supportHref, t]);
  const { slot, claimedByPage } = usePageFooterSlot(pageFooter);

  return (
    <Navbar
      items={items}
      title={navbarTitle}
      titleLevel={navbarTitleLevel}
      activeHref={activeHref}
      onNavigate={onNavigate}
      userName={userName}
      onLogout={onLogout}
      footer={footer}
      settingsFooter={settingsFooter}
      sidebarWidget={sidebarWidget}
      actions={floatingActions}
      infoHref={infoHref}
      supportHref={supportHref}
      height={height}
      mobileFooterPlacement={mobileFooterPlacement}
      mainElement={mainElement}
      hideMobileNavigation={hideMobileNavigation}
    >
      <Box
        sx={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          ...bleedThroughPageBottom(),
        }}
      >
        <PageBackdrop background={background} tone={backgroundTone} animated={backdropAnimated} />
        <PageSeasonalBackdrop />
        <motion.div
          initial={enter.container.initial}
          animate={enter.container.animate}
          variants={enter.container.variants}
          style={foregroundStyle}
        >
          <motion.div variants={enter.item.variants} style={headerItemStyle}>
            {headerLayout === "light" ? (
              <PageHeaderLight
                brand={lightHeader.brand}
                hiddenTitle={lightHeader.hiddenTitle}
                info={headerInfo}
                actions={inlineActions}
                variant={headerVariant}
              />
            ) : (
              <PageHeader
                title={title}
                titleLevel={titleLevel}
                context={pageContext}
                subtitle={subtitle}
                actions={inlineActions}
                info={headerInfo}
                compact={isMobile}
                variant={headerVariant}
              />
            )}
          </motion.div>
          <motion.div variants={enter.item.variants} style={contentItemStyle}>
            <PageFooterContext.Provider value={slot}>
              <RouteBoundary enabled={skeleton}>{children}</RouteBoundary>
            </PageFooterContext.Provider>
          </motion.div>
          {footerOnPage && pageFooter && !claimedByPage ? (
            <PageFooter compact={false}>{pageFooter}</PageFooter>
          ) : null}
        </motion.div>
      </Box>
    </Navbar>
  );
}
