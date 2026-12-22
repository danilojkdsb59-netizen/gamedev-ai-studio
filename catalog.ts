import type { AgentProfile, Engine, SkillManifest } from "./types.js";
import fs from "node:fs";
import path from "node:path";

export function loadCatalog(root = process.cwd()) {
  const engines: Engine[] = ["godot", "unity", "unreal"];
  const agents: AgentProfile[] = [];
  const skills: SkillManifest[] = [];
  for (const engine of engines) {
    const agentDir = path.join(root, "engines", engine, "agents");
    const skillDir = path.join(root, "engines", engine, "skills");
    if (fs.existsSync(agentDir)) for (const file of fs.readdirSync(agentDir).filter(x => x.endsWith(".json"))) {
      agents.push(JSON.parse(fs.readFileSync(path.join(agentDir, file), "utf8")) as AgentProfile);
    }
    if (fs.existsSync(skillDir)) for (const dir of fs.readdirSync(skillDir)) {
      const manifest = path.join(skillDir, dir, "skill.json");
      if (fs.existsSync(manifest)) skills.push(JSON.parse(fs.readFileSync(manifest, "utf8")) as SkillManifest);
    }
  }
  return { agents, skills };
}
