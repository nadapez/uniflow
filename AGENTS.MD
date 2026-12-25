# AGENTS.md

## Overview

Knowledge Base Dashboard built with Vue 3 (`<script setup>`), TypeScript, and Vite.

The current prototype uses in-memory mock data and Vue reactivity to browse and manage hierarchical notes, folders, and collections.

The architecture is intended to evolve toward a source-independent data layer:

- **GraphModel:** manages nodes, references, relationships, and data access.
- **TreeModel:** defines hierarchical projections over graph data.
- **Views:** render model data in different forms, such as trees, tables, galleries, and editors.
- **Adapters:** will eventually connect models to external data sources.

Do not implement future architectural layers prematurely. Keep the current prototype simple while preserving clear separation of responsibilities.

## Commands

- **Install:** `pnpm install`
- **Dev server:** `pnpm dev`
- **Type-check & build:** `pnpm run build` (verify `vue-tsc` / TypeScript errors before finishing)
- **Test / Lint:** Add exact scripts here once configured in `package.json`.

## Architecture & Key Files

- `src/main.ts` — App entry point and global style imports.
- `src/App.vue` — Root component rendering `MainLayout`.
- `src/layouts/MainLayout.vue` — Page shell combining header, sidebar, workspace, and footer.
- `src/components/layout/` — Header, sidebar, workspace, and footer components.
- `src/components/tree/TreeItem.vue` — Recursive tree node renderer.
- `src/models/treeModel.ts` — Tree types and the `TreeModel` interface.
- `src/models/treeModelMock.ts` — In-memory `TreeNodelMock` implementation of `TreeModel`.
- `src/assets/` & `src/style.css` — Theme variables and global styles.

## Guidelines & Boundaries

### Vue and TypeScript

- Use Vue 3 Composition API with `<script setup lang="ts">`.
- Prefer explicit TypeScript interfaces and types.
- Use Vue reactivity for application state.
- Keep components focused on rendering and user interaction.

### Model Responsibilities

- Keep domain logic and data operations inside models, not Vue components.
- Keep tree traversal and hierarchy resolution inside `TreeModel`.
- Components must not duplicate tree traversal logic.
- Do not assume that every node has exactly one parent.
- Keep node data independent from its visual representation.
- Avoid coupling domain models to Vue-specific presentation components.

### Data Flow

- Components should read data through model APIs.
- Route data modifications through model methods rather than directly mutating persistent data from components.
- Keep mock-data implementation details inside the model layer.
- Avoid introducing unnecessary abstractions while the application is still a prototype.

### Dependencies

- Do not add state-management libraries or backend services unless explicitly requested.
- Prefer Vue's built-in reactivity before introducing additional state-management tools.

### Existing Files

- Do not modify `HelloWorld.vue`, `SettingsPanel.vue`, or `SettingsPanel copy.vue` unless asked.
- Confirm with the user before deleting or wiring unfinished files.

### Directory Hygiene

- Avoid creating nested `models/models/` folders.
- Place domain models directly under `src/models/`.
- Keep Vue components under `src/components/`.

## Agents & Skills

No agents or skills are implemented yet.

When introducing agents, tools, or skills, document their location, inputs/outputs, and safety boundaries here.
