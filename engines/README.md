# Engine modules

Each engine module owns its agent profiles and skills. Keep engine-specific APIs and workflows isolated; shared contracts belong in `/shared`.

- `godot/`: Godot 2D/3D workflows and GDScript.
- `unity/`: Unity workflows and C#.
- `unreal/`: Unreal Engine workflows, C++ and Blueprints.

Profiles and skill manifests are loaded from JSON files. Skills are advisory instructions, not executable code.