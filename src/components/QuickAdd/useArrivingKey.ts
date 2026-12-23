import { useState } from "react";

interface KeysSnapshot {
  signature: string;
  keys: string[];
  arriving: string | null;
}

function onlyNewcomer(previous: string[], next: string[]): string | null {
  if (next.length <= previous.length) return null;
  const newcomers = next.filter((key) => !previous.includes(key));
  return newcomers.length === 1 ? (newcomers[0] ?? null) : null;
}

export interface UseArrivingKeyResult {
  signature: string;
  arriving: string | null;
}

export function useArrivingKey(keys: string[]): UseArrivingKeyResult {
  const signature = JSON.stringify(keys);
  const [snapshot, setSnapshot] = useState<KeysSnapshot>({ signature, keys, arriving: null });

  if (snapshot.signature !== signature) {
    setSnapshot({ signature, keys, arriving: onlyNewcomer(snapshot.keys, keys) });
  }

  return { signature, arriving: snapshot.arriving };
}
