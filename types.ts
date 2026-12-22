export type Engine = "godot" | "unity" | "unreal";
export type TaskKind = "design" | "art" | "animation" | "programming" | "audio" | "level" | "qa" | "optimization" | "release" | "unknown";
export interface TaskRequest { prompt: string; engine?: Engine; projectPath?: string; version?: string; }
export interface PlannedTask {
  id: string; title: string; kind: TaskKind; agentId: string; skillIds: string[];
  dependsOn: string[]; acceptance: string[]; risk: "low" | "medium" | "high";
}
export interface RunPlan {
  engine: Engine; request: string; tasks: PlannedTask[]; requiresApproval: boolean;
  warnings: string[];
}
export interface AgentProfile { id: string; engine: Engine; name: string; description: string; capabilities: string[]; }
export interface SkillManifest { id: string; engine: Engine | "shared"; name: string; description: string; tags: string[]; version: string; }
