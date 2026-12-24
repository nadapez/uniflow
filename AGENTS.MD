# AGENTS.MD

## Package Purpose

This project is a **Knowledge Base Dashboard** built with Vue 3, TypeScript, and Vite. Its primary purpose is to help users organize, browse, and view notes, folders, and collections in a hierarchical tree structure. The application provides a clean, modern UI for navigating and managing knowledge items, making it suitable for personal knowledge management, research, or educational use.

## Basic Architecture

- **Frontend Framework:** Vue 3 (Composition API, `<script setup>`)
- **Language:** TypeScript
- **Build Tool:** Vite
- **UI Structure:** The app uses a main layout with a header, sidebar (tree explorer), workspace (main content area), and footer.
- **State Management:** Local state via Vue's reactivity system; no external state management library.
- **Tree Model:** All hierarchical data (notes, folders, collections) is managed in-memory via a TypeScript model.

### Component Overview

- **App.vue:** Root component, sets up the main layout.
- **MainLayout.vue:** Defines the overall page structure (header, sidebar, main content, footer).
- **AppHeader/AppSidebar/AppWorkspace/AppFooter:** Layout subcomponents for navigation, tree explorer, main content, and footer.
- **TreeItem.vue:** Recursive component for rendering tree nodes (folders, notes, collections).
- **treeModel.ts:** Central model for all hierarchical data and utility functions.

## Folder Structure and File Explanations

```
src/
├── App.vue                # Root Vue component, loads MainLayout
├── main.ts                # Application entry point, mounts Vue app
├── style.css              # Global styles and CSS variables
├── assets/                # Static assets (e.g., theme CSS)
├── components/            # Reusable and layout components
│   ├── HelloWorld.vue     # Example/demo component (not used in main app)
│   ├── SettingsPanel.vue  # Settings panel UI (not wired in main layout)
│   ├── SettingsPanel copy.vue # Duplicate/backup of settings panel
│   ├── layout/            # Layout-related components
│   │   ├── AppFooter.vue      # Footer bar (copyright, version)
│   │   ├── AppHeader.vue      # Header bar (branding, menu)
│   │   ├── AppSidebar.vue     # Sidebar with tree explorer
│   │   └── AppWorkspace.vue   # Main content area, shows node details or children
│   └── tree/
│       └── TreeItem.vue   # Recursive tree node renderer for sidebar
├── layouts/
│   └── MainLayout.vue     # Main application layout (header, sidebar, content, footer)
├── models/
│   ├── treeModel.ts       # TypeScript model for tree data and utility functions
│   └── models/            # (Empty, reserved for future models)
```

### File/Folder Details

- **App.vue:** Loads `MainLayout` and provides the dashboard entry point.
- **main.ts:** Bootstraps the Vue app and applies global styles.
- **style.css:** Defines CSS variables and global styles, imports theme.
- **assets/:** Contains static files like theme CSS.
- **components/:** Houses all Vue components.
  - **HelloWorld.vue:** Demo component, not used in main UI.
  - **SettingsPanel.vue:** UI for settings (not currently integrated).
  - **layout/:** Layout components:
    - **AppHeader.vue:** Top bar with branding and dropdown menu.
    - **AppSidebar.vue:** Sidebar with tree explorer, uses `TreeItem`.
    - **AppWorkspace.vue:** Main area, displays node details or children.
    - **AppFooter.vue:** Bottom bar with copyright.
  - **tree/:** Tree rendering logic:
    - **TreeItem.vue:** Recursive component for displaying nodes and their children.
- **layouts/MainLayout.vue:** Composes the main page structure, wiring together header, sidebar, workspace, and footer.
- **models/treeModel.ts:** Defines the `TreeNode` type, mock data, and utility functions for tree navigation (get roots, children, node by ID).
- **models/models/:** Currently empty, reserved for future expansion.

---

## Agents and Skills

**No agents or skills are currently implemented in this project.**  
This file serves as a reference for the current architecture and as a placeholder for future agent-based features.
