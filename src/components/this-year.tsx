"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * The year now. The page carries the year it was built in, which also stands
 * without script; in the browser the year of the visit takes its place.
 */
export function ThisYear({ built }: { built: number }) {
  return useSyncExternalStore(
    never,
    () => new Date().getFullYear(),
    () => built,
  );
}
