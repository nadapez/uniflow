<script setup lang="ts">
import { computed, inject, ref } from "vue";
import {
    Folder,
    FolderOpen,
    FileText,
    Layers,
    ChevronRight,
    ChevronDown,
} from "@lucide/vue";

import { treeModelKey, type TreeNode } from "../../models/treeModel";

const props = defineProps<{
    node: TreeNode;
    selectedId?: string | null;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
}>();

const treeModel = inject(treeModelKey);

if (!treeModel) {
    throw new Error("TreeItem requires a TreeModel provided by AppSidebar.");
}

const expanded = ref(false);

const children = computed(() => treeModel.getChildren(props.node.id));

const hasChildren = computed(() => children.value.length > 0);

const isSelected = computed(() => props.selectedId === props.node.id);

const nodeIcon = computed(() => {
    switch (props.node.type) {
        case "root":
            return Folder;
        case "collection":
            return Layers;
        case "folder":
            return expanded.value ? FolderOpen : Folder;
        case "note":
        case "item":
            return FileText;
    }
});

function toggleExpanded() {
    if (hasChildren.value) {
        expanded.value = !expanded.value;
    }
}

function handleNodeClick() {
    if (isSelected.value) {
        toggleExpanded();
    } else {
        emit("select", props.node);
    }
}
</script>

<template>
    <div class="tree-node">
        <div
            class="tree-row"
            :class="{ selected: isSelected }"
            @click="handleNodeClick"
        >
            <!-- Expansion control -->
            <button
                class="tree-chevron"
                :class="{ invisible: !hasChildren }"
                aria-label="Expand or collapse"
                @click.stop="toggleExpanded"
            >
                <component
                    :is="expanded ? ChevronDown : ChevronRight"
                    :size="14"
                />
            </button>

            <!-- Node icon -->
            <component :is="nodeIcon" :size="16" class="tree-icon" />

            <!-- Node label -->
            <span class="tree-label">
                {{ node.label }}
            </span>
        </div>

        <!-- Recursive children -->
        <div v-if="expanded && hasChildren" class="tree-children">
            <TreeItem
                v-for="child in children"
                :key="child.id"
                :node="child"
                :selected-id="selectedId"
                @select="emit('select', $event)"
            />
        </div>
    </div>
</template>

<style scoped>
.tree-row {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 8px;
    border-radius: 5px;
    cursor: pointer;
    /* font-size: 13px; */
    color: hsl(200, 80%, 80%);
}

.tree-row:hover {
    background: var(--color-bg-card);
}

.tree-row.selected {
    background: var(--color-bg-card-hover);
    color: #111111;
}

.tree-chevron {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 20px;
    padding: 0;
    border: none;
    background: transparent;
    color: #94a3b8;
    cursor: pointer;
    flex-shrink: 0;
}

.tree-chevron.invisible {
    visibility: hidden;
    cursor: default;
}

.tree-icon {
    flex-shrink: 0;
    color: hsl(210, 80%, 65%);
}

.selected .tree-icon {
    color:  hsl(210, 80%, 15%);
}

.tree-label {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.tree-children {
    padding-left: 16px;
}
</style>
