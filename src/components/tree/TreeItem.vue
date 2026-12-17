<script setup lang="ts">
import {
    Folder,
    FolderOpen,
    FileText,
    Layers,
    Clock,
    ChevronRight,
    ChevronDown,
} from "@lucide/vue";

import { computed, ref } from "vue";
import { getChildren, type TreeNode } from "../../models/treeModel";

const props = defineProps<{
    node: TreeNode;
    selectedId?: string | null;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
}>();

const expanded = ref(false);

const children = computed(() => {
    return getChildren(props.node.id);
});

const hasChildren = computed(() => children.value.length > 0);

function toggle() {
    if (hasChildren.value) {
        expanded.value = !expanded.value;
    }

    emit("select", props.node);
}

function selectChild(node: TreeNode) {
    emit("select", node);
}

function iconName(type: TreeNode["type"]) {
    switch (type) {
        case "root":
            return "folder";
        case "collection":
            return "layers";
        case "folder":
            return "folder";
        case "note":
        case "item":
            return "file-text";
    }
}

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
</script>

<template>
    <div class="tree-node">
        <div
            class="tree-row"
            :class="{ selected: selectedId === node.id }"
            @click="toggle"
        >
            <span class="tree-chevron">
              <component
                v-if="hasChildren"
                :is="expanded ? ChevronDown : ChevronRight"
                :size="14"
              />
            </span>

            <component
              :is="nodeIcon"
              :size="16"
              :stroke-width="1.8"
              class="tree-icon"
            />

            <span class="tree-label">
              {{ node.label }}
            </span>
        </div>

        <div v-if="expanded && hasChildren" class="tree-children">
            <TreeItem
                v-for="child in children"
                :key="child.id"
                :node="child"
                :selected-id="selectedId"
                @select="selectChild"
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
    font-size: 13px;
    color: #475569;
}

.tree-row:hover {
    background: #f1f5f9;
}

.tree-row.selected {
    background: #e0e7ff;
    color: #3730a3;
}

.tree-chevron {
    width: 12px;
    color: #94a3b8;
    font-size: 12px;
}

.tree-icon {
    font-size: 11px;
    color: #64748b;
}

.tree-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.tree-children {
    padding-left: 16px;
}
</style>
