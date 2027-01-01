import { llmsText } from "@/content/llms";

// The ending .search.ts makes this a page of the site only while search
// engines are let in: see pageExtensions in next.config.ts.
export const dynamic = "force-static";

export const GET = () =>
  new Response(llmsText(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
