<script setup lang="ts">
import { provide } from "vue";
import TreeItem from "../tree/TreeItem.vue";

import { treeModelKey, type TreeNode } from "../../models/treeModel";
import { treeModel } from "../../models/treeModelMock";

defineProps<{
    selectedId: string | null;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
}>();

provide(treeModelKey, treeModel);

const roots = treeModel.getRootNodes();
</script>

<template>
    <aside class="app-sidebar">
        <div class="sidebar-heading">
            <button
                class="add-btn"
                @click="emit('create')"
                title="Add new item"
            >
                +
            </button>
        </div>

        <div class="tree-container">
            <TreeItem
                v-for="node in roots"
                :key="node.id"
                :node="node"
                :selected-id="selectedId"
                @select="emit('select', $event)"
            />
        </div>
    </aside>
</template>

<style scoped>
.app-sidebar {
    grid-area: sidebar;
    background: var(--color-bg-default);
    border-right: 1px solid var(--color-border-card);
    padding: 16px 10px;
    overflow-y: auto;
}

.sidebar-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: -10px 8px 14px;
}

.sidebar-heading h3 {
    font-size: 14px;
    font-weight: 600;
}

.sidebar-heading button {
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 20px;
}

.tree-container {
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.add-btn {
    border: 1px solid var(--color-border-card);
    background: var(--color-bg-card-hover);
    cursor: pointer;
    font-size: 20px;
}
</style>
