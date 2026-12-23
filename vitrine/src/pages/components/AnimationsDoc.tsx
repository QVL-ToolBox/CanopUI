import { DocPage } from "../../kit/DocPage";
import { SimulatedReducedMotionStyles } from "../../motion/SimulatedReducedMotionStyles";
import { AnimationDemoSection } from "./animations/AnimationDemoSection";
import { animationCode, animationDemos } from "./animations/animationDemos";
import { AnimationsSettingsBar } from "./animations/AnimationsSettingsBar";
import { AnimationsSummary } from "./animations/AnimationsSummary";
import { useAnimationsPage } from "./animations/useAnimationsPage";

export default function AnimationsDoc() {
  const { texts, motion, scrollToDemo } = useAnimationsPage();

  return (
    <DocPage title={texts.title} intro={texts.intro}>
      {motion.simulated ? <SimulatedReducedMotionStyles /> : null}
      <AnimationsSettingsBar texts={texts} motion={motion} />
      <AnimationsSummary texts={texts} demos={animationDemos} onSelect={scrollToDemo} />
      {animationDemos.map((demo) => (
        <AnimationDemoSection
          key={animationCode(demo)}
          demo={demo}
          reduced={motion.reduced}
          replayLabel={texts.replay}
        />
      ))}
    </DocPage>
  );
}
