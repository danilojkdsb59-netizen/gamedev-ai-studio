import { describe, it, expect } from "vitest";
import { createPlan } from "../src/router/index.js";

describe("router", () => {
  it("routes explicit engine requests", () => {
    const plan = createPlan({ prompt: "Make a 2D platformer with sprites and animation", engine: "godot" });
    expect(plan.engine).toBe("godot");
    expect(plan.tasks.length).toBeGreaterThan(0);
  });
  it("rejects ambiguous engine requests", () => {
    expect(() => createPlan({ prompt: "Make a game with sprites and animation" })).toThrow(/ambiguous/i);
  });
  it("does not claim execution", () => {
    const plan = createPlan({ prompt: "Fix a bug in my Unity project" , engine: "unity" });
    expect(plan.requiresApproval).toBe(true);
    expect(plan.warnings.join(" ")).toMatch(/Dry-run/i);
  });
});
