# Architecture

## Control plane
The Router classifies intent, resolves the engine, selects agents and skills, builds a dependency graph and creates a plan. A future execution layer will dispatch approved tasks through engine adapters and tool providers.

## Data plane
Engine adapters inspect project metadata and expose narrow operations such as import validation, headless editor checks, test execution and build invocation. Each adapter must document supported versions and executable discovery.

## Agent contract
Agents receive a bounded task, project context, permitted tools, selected skills, acceptance criteria and a token/time budget. They return changed-file lists, test evidence, unresolved risks and a concise handoff.

## Skill contract
A skill is a versioned instruction module, not an executable plugin. It contains purpose, scope, prerequisites, workflow, pitfalls, validation and references.

## Validation
A task is complete only if all acceptance criteria pass or are explicitly marked blocked with evidence. The planner alone never marks tasks complete.
