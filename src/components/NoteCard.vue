<script setup lang="ts">
import { type TreeNode } from '../models/treeModel';
import { Folder, Layers, FileText } from '@lucide/vue';

const props = defineProps<{
  child: TreeNode;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
} > ();

function iconFor(node: TreeNode) {
    switch (node.type) {
        case "folder":
            return Folder;
        case "collection":
            return Layers;
        default:
            return FileText;
    }
}
</script>

<template>
    <div class="child-item-card" @click="emit('select', child)">
        <div class="child-item-title">
            <component :is="iconFor(child)" :size="20" />
            <span>{{ child.label }}</span>
        </div>
        <div class="child-item-text">{{ get_summary(child) }}</div>
    </div>

    <p v-if="children.length === 0">This folder is empty.</p>
</template>
