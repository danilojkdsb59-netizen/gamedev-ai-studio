# GameDev AI Studio

A modular multi-engine game-development agent system for Godot, Unity and Unreal Engine.

**Initial catalog:** 84 engine-specific skills, 36 specialized agents, one central router and an extensible Skill Factory.

> This repository is a development framework, not an autonomous guarantee of finished games. Agents must inspect project files, use available tools, run checks and report evidence. Engine execution requires the corresponding editor/CLI installed on the user's machine.

## Goals
- Full game-development lifecycle: concept, design, art pipeline, sprites, 2D/3D animation, programming, audio, levels, QA, optimization and release.
- Engine-aware routing with project/version detection.
- Skills as versioned, testable Markdown modules with metadata.
- Agent profiles with clear responsibilities and deliverables.
- Dynamic skill creation with duplicate detection, validation and human approval.
- Safe-by-default file operations and auditable changes.

## Engines
- Godot 2D/3D
- Unity
- Unreal Engine

## Quick start
Requirements: Node.js 20+ (or Bun 1.1+).

```bash
npm install
cp .env.example .env
npm run dev -- "Create a third-person prototype with an inventory and save system"
npm test
```

The starter CLI plans and routes tasks locally. Connect an LLM provider using the adapter interface before expecting natural-language generation. Engine-specific execution adapters are intentionally explicit and must be configured with installed engine paths.

## Repository map
- `src/router`: intent analysis, engine selection, planning, dispatch and validation.
- `engines/*/skills`: 28 skills per engine.
- `engines/*/agents`: 12 agent profiles per engine.
- `skill-factory`: create, lint, deduplicate and register new skills.
- `shared`: cross-engine workflows and standards.
- `docs`: architecture, safety and contribution guides.
- `tests`: automated tests.

## Safety
The system defaults to dry-run. It must not delete files, install packages, run arbitrary shell commands, publish builds, push Git commits or overwrite project assets without explicit approval. Secrets belong in environment variables and must never be committed.

## Status
Foundation scaffold. Treat a task as complete only when its acceptance criteria have been checked and evidence is recorded in the run report.
