# StudyPath — AI-Native Structured Learning Companion

An Anna App that transforms self-directed learning by turning course materials into a structured, AI-guided study experience.

## How It Works

```
① Resource Collection → ② Learning Map → ③ Chapter Deep Learning
   Upload files/drag     AI generates       Concepts → Examples
   or add links           chapter outline    → Quizzes → Research Qs
```

## Features

- **Multi-Subject Dashboard** — manage multiple courses with progress tracking
- **Learning Path Visualization** — scrollable chapter nodes with completion states
- **AI Study Mentor** — proactive lecturer that explains, quizzes, and guides
- **Resource-Aware Initialization** — uploaded files become chapter content
- **Drag-and-Drop Upload** — supports text, markdown, PDF metadata
- **Resizable Panels** — customizable workspace layout

## Tech Stack

- React 18 + Vite + Zustand
- Anna App Runtime SDK (`@anna-ai/app-runtime`)
- Newsreader + Geist typography
- C-v4 refined light design system

## Quick Start

```bash
npm install
npm run build
anna-app dev --manifest manifest.json --bundle bundle --mock-llm fixtures/replies.jsonl
```

## Submission

Anna AI-Native App Hackathon 2026 · DoraHacks

## Structure

```
├── manifest.json          # Anna AppManifest schema:2
├── app.json               # Listing metadata
├── SKILL.md               # AI behavior + few-shot examples
├── bundle/                # Built static SPA
├── src/                   # React source
│   ├── components/        # 22 React components
│   ├── store/             # Zustand state management
│   ├── anna/              # Anna SDK integration + seed data
│   └── hooks/             # useSelection, useScrollContext, useResizable
├── executas/study-coach/  # Anna Skill definition
└── fixtures/              # Mock LLM responses
```

## License

MIT
