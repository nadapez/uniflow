<script setup lang="ts">
import { computed } from 'vue';
import { useTreeSelectionStore } from '../stores/treeSelection';
import TreeItem from "../features/tree/TreeItem.vue";
import AppMain from "./AppMain.vue";
import { getRootNodes, type TreeNode } from "../models/treeModel";

const props = defineProps<{
    treeId: string;
}>();

const store = useTreeSelectionStore();
const roots = getRootNodes();

function handleSelect(node: TreeNode) {
    store.selectNode(props.treeId, node);
}

const selectedNode = computed(() => store.selected[props.treeId] ?? null);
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
