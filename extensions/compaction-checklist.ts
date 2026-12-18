import { readFileSync } from "node:fs";
import type { ExtensionAPI } from "@draht/coding-agent";

const checklist = readFileSync(new URL("../checklist.md", import.meta.url), "utf8").trim();

// Keeps draht's own summarizer and adds the checklist to its instructions.
// The text after /compact (event.customInstructions) is kept after the checklist.
export default function compactionChecklist(draht: ExtensionAPI) {
	draht.on("session_before_compact", async (event) => ({
		customInstructions: [checklist, event.customInstructions].filter(Boolean).join("\n\n"),
	}));
}
