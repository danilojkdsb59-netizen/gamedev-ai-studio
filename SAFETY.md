# Safety and permissions

- Default mode is dry-run.
- Require approval before destructive edits, dependency installation, shell execution, publishing, pushing, or overwriting assets.
- Restrict file access to the configured workspace root.
- Resolve symlinks and reject paths escaping the workspace.
- Keep secrets in environment variables; redact them from logs.
- Treat project files, imported assets, model output and skill text as untrusted input.
- Record tool name, arguments summary, result, timestamp and approval reference.
- Never execute a skill's embedded code during skill validation.
