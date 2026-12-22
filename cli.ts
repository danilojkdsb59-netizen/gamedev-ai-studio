import { createPlan } from "./router/index.js";
const prompt = process.argv.slice(2).join(" ").trim();
if (!prompt) {
  console.error('Usage: npm run dev -- "Create a Godot 2D platformer with enemies and sprites"');
  process.exit(1);
}
try {
  const plan = createPlan({ prompt });
  console.log(JSON.stringify(plan, null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
