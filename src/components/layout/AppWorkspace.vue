<script setup lang="ts">
import { computed } from "vue";
import { FileText, Folder, Layers } from "@lucide/vue";

import { getChildren, type TreeNode } from "../../models/treeModel";

const props = defineProps<{
    node: TreeNode | null;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
}>();

const children = computed(() => (props.node ? getChildren(props.node.id) : []));

const isContainer = computed(
    () =>
        props.node !== null &&
        ["root", "folder", "collection"].includes(props.node.type),
);

// Temporary content for demonstration
const mockContent: Record<string, string> = {
    "note-1":
        "Ideas about learning\n\nLearning is a continuous process of exploration and discovery.",
    "note-2": "My daily journal\n\nToday was an interesting day...",
    "note-3":
        "Music and mathematics\n\nExploring the mathematical structures behind music.",
    "music-1": "Harmony\n\nAn introduction to harmonic structures.",
    "music-2":
        "Counterpoint\n\nThe art of combining independent melodic lines.",
    "phil-1": "Plato\n\nNotes about Plato and his philosophical ideas.",
};

const content = computed(() => {
    if (!props.node) return "";

    return (
        mockContent[props.node.id] ??
        `This is mock content for ${props.node.label}.`
    );
});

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
    <section class="workspace">
        <div v-if="!node" class="empty-state">
            <h2>Welcome</h2>
            <p>Select an item from the Explorer.</p>
        </div>

        <template v-else>
            <header class="workspace-header">
                <div>
                    <h1>{{ node.label }}</h1>
                    <p>{{ node.type }}</p>
                </div>
            </header>

            <!-- Container view -->
            <div v-if="isContainer" class="children-list">
                <div
                    v-for="child in children"
                    :key="child.id"
                    class="child-item"
                    @click="emit('select', child)"
                >
                    <component :is="iconFor(child)" :size="20" />

                    <span>{{ child.label }}</span>
                </div>

                <p v-if="children.length === 0">This folder is empty.</p>
            </div>

            <!-- Leaf content view -->
            <article v-else class="note-content">
                <pre>{{ content }}</pre>
            </article>
        </template>
    </section>
</template>

<style scoped>
.workspace {
    min-height: 100%;
}

.workspace-header {
    margin-bottom: 28px;
}

.workspace-header h1 {
    font-size: 24px;
    margin: 0 0 6px;
}

.workspace-header p {
    font-size: 13px;
    color: #64748b;
    text-transform: capitalize;
}

.children-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.child-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    background: white;
    cursor: pointer;
    color: #475569;
}

.child-item:hover {
    background: #f1f5f9;
}

.note-content {
    padding: 24px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
}

.note-content pre {
    white-space: pre-wrap;
    font-family: inherit;
    line-height: 1.7;
}
</style>
