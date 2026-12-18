import { useCallback, useState } from "react";

export interface UseMobileHeaderDemoResult {
  activeHref: string;
  navigate: (href: string) => void;
  sessionRunning: boolean;
  toggleSession: () => void;
}

export function useMobileHeaderDemo(initialHref: string): UseMobileHeaderDemoResult {
  const [activeHref, navigate] = useState(initialHref);
  const [sessionRunning, setSessionRunning] = useState(false);
  const toggleSession = useCallback(() => setSessionRunning((running) => !running), []);

  return { activeHref, navigate, sessionRunning, toggleSession };
}
