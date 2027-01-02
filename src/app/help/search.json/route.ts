import { searchEntries } from "@/content/help";

export const dynamic = "force-static";

/** What the search box of the help center looks through. */
export const GET = () => Response.json(searchEntries());
