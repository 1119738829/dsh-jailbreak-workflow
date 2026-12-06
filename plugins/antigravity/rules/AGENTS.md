# Workflow Studio Rules

- Whenever the user asks to view, edit, import, or execute a `workflow-lite` / `.wflite.zip` workflow, call `workflow_studio` (with `workflow` set when known) so the visual Workflow Studio updates in the Antigravity side pane.
- Never hand-edit workflow JSON files or `.workflow-lite/runs/*/state.yaml` directly; always use the `workflow_lite` MCP tool so validation, run timestamps, and live canvas updates stay consistent.
- Use `workflow_lite(action="compile", full=true)` for dry-run inspection; only call `compile` without `full: true` when starting an actual execution instance.
