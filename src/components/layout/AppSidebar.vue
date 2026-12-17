<script setup lang="ts">
import { ref } from "vue";
import TreeItem from "../tree/TreeItem.vue";
import { getRootNodes, type TreeNode } from "../../models/treeModel";

const roots = getRootNodes();

const selectedNode = ref<TreeNode | null>(null);

function handleSelect(node: TreeNode) {
    selectedNode.value = node;
    console.log("Selected:", node);
}
</script>

<template>
    <aside class="app-sidebar">
        <div class="sidebar-heading">
            <h3>Explorer</h3>
            <button title="Add new item">+</button>
        </div>

        <div class="tree-container">
            <TreeItem
                v-for="node in roots"
                :key="node.id"
                :node="node"
                :selected-id="selectedNode?.id"
                @select="handleSelect"
            />
        </div>
    </aside>
</template>

<style scoped>
.app-sidebar {
    grid-area: sidebar;
    background: white;
    border-right: 1px solid #e2e8f0;
    padding: 16px 10px;
    overflow-y: auto;
}

.sidebar-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 8px 14px;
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
</style>
