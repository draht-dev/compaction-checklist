# compaction-checklist

When a coding agent compacts a long session, the summary keeps *what* happened and starts dropping *why*: the reason behind a decision, the option you rejected and why, the agent's own list of follow-ups. One compaction loses little. The second one, a summary of a summary, loses a lot.

This package gives every compaction a fixed checklist ([checklist.md](checklist.md)): decisions with their reasons, rejected options with theirs, follow-ups item by item, exact figures, the next step word for word, and an earlier summary carried over in full. It adds no model call and no fork: the checklist is text that goes into the summarizer's instructions.

It works as a Claude Code plugin and as a draht package.

## Claude Code

```text
/plugin marketplace add draht-dev/compaction-checklist
/plugin install compaction-checklist@compaction-checklist
```

The plugin registers a `PreCompact` hook that prints the checklist. Claude Code passes a `PreCompact` hook's output to the summarizer as compaction instructions, for automatic compactions and `/compact` alike. Anything you type after `/compact` still applies.

## draht

```bash
draht install git:github.com/draht-dev/compaction-checklist
```

The extension adds the checklist to draht's own summary prompt and keeps the text you type after `/compact`. It needs draht 2026.12.19 or later, which lets `session_before_compact` return `customInstructions`. On older versions the extension loads and does nothing.

## Does it help?

I measured it on Claude Code 2.1.346 with Opus 5.5. Real coding sessions of 140k to 260k tokens, with facts written down before any compaction. A judge model scored the agent's answers afterwards without knowing the condition, and a second judge checked.

| Facts the agent knew after two compactions | Plain `/compact` | Checklist |
|---|---|---|
| 3 sessions the checklist was written from | 89.5% | 97.7% (+8.2, 95% interval +6.2 to +10.2) |
| 3 new sessions | 74.1% | 87.0% (+13.0, 95% interval +8.1 to +17.8) |

After a single compaction the difference is small: +0.6 and +3.0 points. Summaries get 10 to 26% longer, and a compaction takes 12 to 26 seconds longer because the summarizer writes more.

The write-up, with what it doesn't show: [I measured the 4D chess /compact hook](https://freye.tech/posts/20261218-compaction-checklist). Scripts and data: [draht-dev/compaction-study](https://github.com/draht-dev/compaction-study).

The draht half is not measured. draht's default summary already has sections for decisions and next steps, so the gain there may be smaller.

## Caveats

- Claude Code doesn't document that a `PreCompact` hook's output becomes compaction instructions. If that changes, compactions fall back to the default summary.
- The checklist was written in English for English sessions.

## Credit

The idea of shaping the summary with a `PreCompact` hook comes from my friend Oli's [How to /compact like a neurodivergent 4D chess player](https://iosonntag.substack.com/p/how-to-compact-like-a-neurodivergent). Oli's hook forks the session to write the instructions; this package uses a fixed checklist instead, which did better in my tests at no extra cost.

## License

MIT
