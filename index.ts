import type { Engine, RunPlan, TaskKind, TaskRequest, PlannedTask } from "../types.js";
import { loadCatalog } from "../catalog.js";

const engineWords: Record<Engine, string[]> = {
  godot: ["godot", "gdscript", "godot engine"],
  unity: ["unity", "c#", "monobehaviour"],
  unreal: ["unreal", "ue5", "ue 5", "blueprint", "unreal engine"]
};
const kindWords: Record<TaskKind, string[]> = {
  design: ["design", "gdd", "concept", "mechanic", "gameplay loop"],
  art: ["sprite", "pixel art", "texture", "model", "character", "environment", "material"],
  animation: ["animation", "animate", "rig", "skeleton", "walk cycle"],
  programming: ["code", "program", "implement", "script", "system", "mechanic"],
  audio: ["audio", "sound", "music", "sfx"],
  level: ["level", "map", "world", "stage", "environment layout"],
  qa: ["bug", "error", "crash", "test", "debug", "fix"],
  optimization: ["optimize", "performance", "fps", "memory", "profil"],
  release: ["build", "export", "publish", "package", "release"],
  unknown: []
};
function detectEngine(prompt: string, explicit?: Engine): Engine {
  if (explicit) return explicit;
  const text = prompt.toLowerCase();
  const scores = (Object.entries(engineWords) as [Engine, string[]][]).map(([engine, words]) =>
    [engine, words.reduce((n, word) => n + (text.includes(word) ? 1 : 0), 0)] as const
  ).sort((a,b) => b[1] - a[1]);
  if (scores[0]![1] === 0 || scores[0]![1] === scores[1]![1]) {
    throw new Error("Engine is ambiguous. Specify Godot, Unity or Unreal explicitly.");
  }
  return scores[0]![0];
}
function detectKinds(prompt: string): TaskKind[] {
  const text = prompt.toLowerCase();
  const found = (Object.entries(kindWords) as [TaskKind, string[]][])
    .filter(([kind, words]) => kind !== "unknown" && words.some(w => text.includes(w)))
    .map(([kind]) => kind);
  return found.length ? found : ["programming"];
}
export function createPlan(request: TaskRequest, root = process.cwd()): RunPlan {
  const engine = detectEngine(request.prompt, request.engine);
  const catalog = loadCatalog(root);
  const agents = catalog.agents.filter(a => a.engine === engine);
  const skills = catalog.skills.filter(s => s.engine === engine);
  const kinds = detectKinds(request.prompt);
  const tasks: PlannedTask[] = kinds.map((kind, i) => {
    const agent = chooseAgent(kind, agents);
    const relevant = skills.filter(s => s.tags.some(t => t === kind || t === "general")).slice(0, 3);
    return {
      id: `${kind}-${i + 1}`, title: `${kind[0]!.toUpperCase()}${kind.slice(1)} work package`,
      kind, agentId: agent?.id ?? "game-architect", skillIds: relevant.map(s => s.id),
      dependsOn: i ? [`${kinds[i - 1]}-${i}`] : [],
      acceptance: ["Changes are scoped to the requested project", "Relevant checks are executed and results recorded"],
      risk: kind === "release" || kind === "programming" ? "medium" : "low"
    };
  });
  return {
    engine, request: request.prompt, tasks,
    requiresApproval: true,
    warnings: ["Dry-run planner: no project files have been changed.", "Execution adapters and an LLM provider must be configured before autonomous implementation."]
  };
}
function chooseAgent(kind: TaskKind, agents: {id:string; capabilities:string[]}[]) {
  const preference: Record<TaskKind,string[]> = {
    design:["game-architect","level-designer"], art:["2d-artist","3d-artist"],
    animation:["3d-animator","2d-animator","character-animator"], programming:["gameplay-programmer"],
    audio:["audio-designer"], level:["level-designer"], qa:["qa-debugger"],
    optimization:["performance-engineer"], release:["game-architect"], unknown:["game-architect"]
  };
  return agents.find(a => preference[kind].includes(a.id)) ?? agents[0];
}
