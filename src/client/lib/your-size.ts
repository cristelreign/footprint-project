import { useSyncExternalStore } from "react";

// "Your size" is remembered on this device only (localStorage, no account).
// Step 1 stores the system and label. Step 2 adds the cm value from Nike's
// size chart, so one saved size can match across men's and women's runs.

export type SizeSystem = "US_M" | "US_W";

export interface YourSize {
  system: SizeSystem;
  label: string;
}

export const SIZE_SYSTEMS: { id: SizeSystem; name: string }[] = [
  { id: "US_M", name: "Men's" },
  { id: "US_W", name: "Women's" },
];

export const SIZE_LABELS: Record<SizeSystem, readonly string[]> = {
  US_M: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13", "14", "15"],
  US_W: ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"],
};

const KEY = "footprint.size";
const CHANGE_EVENT = "footprint:size-change";

function parse(raw: string | null): YourSize | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<YourSize>;
    if (
      (value.system === "US_M" || value.system === "US_W") &&
      typeof value.label === "string" &&
      SIZE_LABELS[value.system].includes(value.label)
    ) {
      return { system: value.system, label: value.label };
    }
  } catch {
    // Ignore a corrupt value; it is treated as "no size set".
  }
  return null;
}

function readRaw(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // Storage can be blocked (private mode, strict settings).
  }
}

// useSyncExternalStore needs the same object back until the value changes.
let cachedRaw: string | null | undefined;
let cachedSize: YourSize | null = null;

function getSnapshot(): YourSize | null {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSize = parse(raw);
  }
  return cachedSize;
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage); // other tabs
  window.addEventListener(CHANGE_EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function setYourSize(size: YourSize | null): void {
  try {
    if (size) localStorage.setItem(KEY, JSON.stringify(size));
    else localStorage.removeItem(KEY);
  } catch {
    // If storage is blocked the choice simply isn't remembered.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useYourSize(): YourSize | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

/** "US 9" for men's sizes, "US W 8" for women's. */
export function formatSize(size: YourSize): string {
  return size.system === "US_W" ? `US W ${size.label}` : `US ${size.label}`;
}
