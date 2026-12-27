<script setup lang="ts">
import AppHeader from "./AppHeader.vue";
import AppSidebar from "./AppSidebar.vue";
import AppFooter from "./AppFooter.vue";
import AppMain from "./AppMain.vue";
import { useTreeSelectionStore } from "../stores/treeSelection";

// Define the treeId for the sidebar tree
const treeId = 'sidebar-tree';
</script>

<template>
    <div class="app-layout">
        <AppHeader />
        <AppSidebar :tree-id="treeId" />
        <AppMain :node="useTreeSelectionStore().selected[treeId]" />
        <AppFooter />
    </div>
</template>

<style>
.app-layout {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    grid-template-rows: 60px minmax(0, 1fr) 36px;

    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";

    height: 100vh;
    overflow: hidden;
}

.main-content {
    grid-area: main;
    overflow-y: auto;
    min-width: 0;
    height: 100%; /* Asegura que ocupe todo el alto de la celda */
    padding: 0; /* Elimina cualquier padding por defecto */
    margin: 0; /* Elimina cualquier margen por defecto */
    background: none; /* Deja que AppWorkspace maneje el fondo */
    display: flex; /* Permite que el hijo crezca */
    flex-direction: column;
}
</style>
