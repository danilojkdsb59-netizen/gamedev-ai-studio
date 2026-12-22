# GameDev AI Studio

A modular multi-engine AI-assisted game development workspace for **Godot, Unity, and Unreal Engine**.

## Current repository bootstrap

This repository is being initialized from the GameDev AI Studio starter package. The complete starter archive contains:

- 84 engine-specific skills (28 per engine)
- 36 agent profiles (12 per engine)
- Central task router with dry-run planning
- Skill Factory lifecycle and templates
- Shared contracts, documentation, tests, and GitHub Actions CI

> The starter archive was prepared separately. The first repository commit is a bootstrap; the full archive contents still need to be imported.

## Intended architecture

- `engines/godot`, `engines/unity`, `engines/unreal`: isolated engine skills and agent profiles.
- `src/router`: deterministic routing and task planning.
- `skill-factory`: templates and validation workflow for proposing new skills.
- `shared`: common contracts and utilities.

## Development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run typecheck
npm test
```

The router currently produces plans only. It does not autonomously modify projects or invoke engine editors. Operations that modify files, install packages, or execute external commands must require explicit approval.

## Safety and scope

- Never claim a task is complete without verifying the resulting files and tests.
- Inspect an existing project before proposing changes.
- Avoid duplicate systems and destructive edits.
- Treat generated skills as proposals until reviewed and approved.

## License

MIT.