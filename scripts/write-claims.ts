// Writes docs/claims.md from src/content/claims.ts. Run with `npm run claims`.
import { writeFileSync } from "node:fs";
import { claimsDocument } from "../src/content/claims-document.ts";

writeFileSync("docs/claims.md", claimsDocument());
console.log("Wrote docs/claims.md");
