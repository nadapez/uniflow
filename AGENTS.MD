# AGENTS.md

## Overview
Knowledge Base Dashboard built with Vue 3 (`<script setup>`), TypeScript, and Vite for browsing and managing hierarchical notes, folders, and collections. State is local to Vue reactivity, and tree data lives in-memory via TypeScript models.

## Commands
- **Install:** `npm install`
- **Dev server:** `npm run dev`
- **Type-check & build:** `npm run build` (verify `vue-tsc` / TypeScript errors before finishing)
- **Test / Lint:** Add exact scripts here once configured in `package.json`.

## Architecture & Key Files
- `src/main.ts` — App entry point and global style imports.
- `src/App.vue` — Root component rendering `MainLayout`.
- `src/layouts/MainLayout.vue` — Page shell combining header, sidebar, workspace, and footer.
- `src/components/layout/` — `AppHeader.vue`, `AppSidebar.vue`, `AppWorkspace.vue`, `AppFooter.vue`.
- `src/components/tree/TreeItem.vue` — Recursive tree node renderer.
- `src/models/treeModel.ts` — `TreeNode` types, mock/initial data, and tree query helpers.
- `src/assets/` & `src/style.css` — Theme variables and global styles.

## Guidelines & Boundaries
- **TypeScript & Vue:** Use Composition API with `<script setup lang="ts">`. Keep tree-traversal logic in `src/models/treeModel.ts` rather than duplicating it inside components.
- **Dependencies:** Do not add state-management libraries or backend services unless explicitly requested.
- **Unused / Duplicate Files:** Do not modify `HelloWorld.vue`, `SettingsPanel.vue`, or `SettingsPanel copy.vue` unless asked; confirm with the user before deleting or wiring unfinished files.
- **Directory Hygiene:** Avoid creating nested `models/models/` folders; place new models directly under `src/models/`.

## Agents & Skills
No agents or skills are implemented yet. When introducing agents, tools, or skills, document their location, inputs/outputs, and safety boundaries here.
