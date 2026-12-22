# Architecture

GameDev AI Studio separates orchestration from engine-specific knowledge.

- **Router:** classifies a request, selects one engine and produces a dry-run plan.
- **Catalog:** loads JSON agent profiles and skill manifests.
- **Engine modules:** hold Godot, Unity and Unreal-specific agent/skill definitions.
- **Skill Factory:** drafts and validates candidate skills; activation requires review.
- **Execution adapters (future):** any filesystem, shell, editor or build operation must be permission-gated.

The current router does not call an LLM and does not modify project files. It only returns a plan.