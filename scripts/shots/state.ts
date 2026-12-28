// What `up` leaves for `capture`: the sign-ins of the run's made-up owners.
// They exist only in the run's own database, which is deleted when it stops.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { settings } from "./settings.ts";

export type State = {
  /** The moment the pictures show, which the browser's clock is set to. */
  shownAt?: string;
  sites: Record<
    string,
    {
      locationId: string;
      ownerEmail: string;
      ownerPassword: string;
      /** Dishes the menu and checkout pictures put in the order. */
      order?: { itemId: string; choice: string }[];
    }
  >;
};

const file = () => resolve(settings.workDir, "state.json");

export function writeState(state: State) {
  writeFileSync(file(), JSON.stringify(state, null, 2), { mode: 0o600 });
}

export function readState(): State {
  try {
    return JSON.parse(readFileSync(file(), "utf8")) as State;
  } catch {
    throw new Error(
      "No run to take pictures from. Start one with: npm run shots -- up",
    );
  }
}
