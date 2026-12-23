import GlobalStyles from "@mui/material/GlobalStyles";

const reducedMotionReset = {
  "*, *::before, *::after": {
    animationDuration: "0.01ms !important",
    animationIterationCount: "1 !important",
    animationTimeline: "none !important",
    transitionDuration: "0.01ms !important",
    transitionDelay: "0.01ms !important",
    scrollBehavior: "auto !important",
  },
};

export function SimulatedReducedMotionStyles() {
  return <GlobalStyles styles={reducedMotionReset} />;
}
