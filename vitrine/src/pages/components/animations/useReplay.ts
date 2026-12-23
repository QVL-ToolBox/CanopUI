import { useCallback, useState } from "react";

export interface UseReplayResult {
  run: number;
  replay: () => void;
}

export function useReplay(): UseReplayResult {
  const [run, setRun] = useState(0);
  const replay = useCallback(() => setRun((current) => current + 1), []);
  return { run, replay };
}
