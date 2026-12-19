<script setup lang="ts">
import { ref } from "vue";

import AppHeader from "../components/layout/AppHeader.vue";
import AppSidebar from "../components/layout/AppSidebar.vue";
import AppFooter from "../components/layout/AppFooter.vue";
import AppWorkspace from "../components/layout/AppWorkspace.vue";

import type { TreeNode } from "../models/treeModel";

const selectedNode = ref<TreeNode | null>(null);

function selectNode(node: TreeNode) {
    selectedNode.value = node;
}
</script>

<template>
    <div class="app-layout">
        <AppHeader />
        <AppSidebar
            :selected-id="selectedNode?.id ?? null"
            @select="selectNode"
        />
        <main class="main-content">
            <AppWorkspace :node="selectedNode" @select="selectNode" />
        </main>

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
    height: 100%;      /* Asegura que ocupe todo el alto de la celda */
    padding: 0;        /* Elimina cualquier padding por defecto */
    margin: 0;         /* Elimina cualquier margen por defecto */
    background: none;  /* Deja que AppWorkspace maneje el fondo */
    display: flex;     /* Permite que el hijo crezca */
    flex-direction: column;
}
</style>
