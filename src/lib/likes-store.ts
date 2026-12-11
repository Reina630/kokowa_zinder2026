import { useSyncExternalStore } from "react";
import { wrestlers } from "./kokowa-data";

// Front-end only: likes live in memory + localStorage until a backend is connected.
type State = { counts: Record<string, number>; mine: Record<string, boolean> };
const KEY = "kokowa-likes-v1";
let state: State = {
  counts: Object.fromEntries(wrestlers.map((w) => [w.id, w.baseLikes])),
  mine: {},
};
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...state, ...(JSON.parse(raw) as State) };
  } catch {
    /* ignore */
  }
}
function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function toggleLike(id: string) {
  load();
  const liked = !!state.mine[id];
  const cur = state.counts[id] ?? 0;
  state = {
    counts: { ...state.counts, [id]: cur + (liked ? -1 : 1) },
    mine: { ...state.mine, [id]: !liked },
  };
  save();
  emit();
}

/** Simulates likes from other spectators (to be replaced by realtime data). */
export function addRemoteLikes(id: string, n: number) {
  load();
  state = { ...state, counts: { ...state.counts, [id]: (state.counts[id] ?? 0) + n } };
  save();
  emit();
}

/** Resets every wrestler's like count to 0 and clears "liked by me" state. */
export function resetAllLikes() {
  load();
  state = {
    counts: Object.fromEntries(Object.keys(state.counts).map((id) => [id, 0])),
    mine: {},
  };
  save();
  emit();
}

const subscribe = (l: () => void) => {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
};
const serverState = state;

export function useLikes() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => serverState,
  );
}
