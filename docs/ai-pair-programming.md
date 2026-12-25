# AI pair programming

Use the responsive header as a running example. The developer makes the design decisions and writes the application code. The agent can inspect, challenge assumptions and verify work.

## 1. How do you give an agent useful context?

**Interview answer** — I give the agent the goal, relevant files, constraints and success criteria. I ask it to check the current repository before relying on earlier summaries.

**Project example** — Keep recurring preferences in [AGENTS.md](../AGENTS.md). Put the current milestone in [the roadmap](project-roadmap.md). Give the immediate task and permissions in the prompt.

> REVIEW the responsive header on the current branch. Read Header.tsx, Navigation.tsx and Header.css. Predict the Tab sequence at 768px and 769px. Separate source findings from browser observations. Give one hint and leave files unchanged.

**Common mistake** — Assuming a branch name proves a feature is complete. Compare committed changes, unstaged edits and untracked files before planning.

## 2. How do you decide what to delegate?

**Interview answer** — I keep the part I want to learn, delegate a bounded task and define how I will check the result.

**Project example** — Break responsive navigation into separate tasks. Start with focus order. Leave Escape handling and CSS cleanup for later. Predict the behavior yourself, then ask the agent to challenge the prediction against the source.

```text
Predict → inspect → make one change → test both layouts → review the diff
```

**Common mistake** — Asking for a full rewrite when the learning goal is to reason about one layout decision. A focused review makes the cause of a regression easier to isolate.

## 3. How do you verify an AI recommendation?

**Interview answer** — I turn a suggestion into a testable prediction and check what might break elsewhere.

**Project example** — Before accepting a suggestion to move the action buttons, trace desktop order too. Compare Tab and Shift+Tab with the mobile menu closed and open, then repeat on desktop. See [the header example](react-fundamentals.md#q10-does-flexbox-order-change-the-dom-or-the-tab-sequence).

**Common mistake** — Treating a successful build as evidence that keyboard navigation works. Record which checks actually ran and what still needs browser verification.
