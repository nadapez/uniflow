<script setup lang="ts">
import { computed } from "vue";
import { FileText, Folder, Layers } from "@lucide/vue";

import type { TreeNode } from "../../models/treeModel";
import { treeModel } from "../../models/treeModelMock";

const props = defineProps<{
    node: TreeNode | null;
}>();

const emit = defineEmits<{
    select: [node: TreeNode];
}>();

const children = computed(() =>
    props.node ? treeModel.getChildren(props.node.id) : [],
);

const isContainer = computed(
    () =>
        props.node !== null &&
        ["root", "folder", "collection"].includes(props.node.type),
);

function get_summary(node: TreeNode): string {
    return `This is mock content for ${node.label}.
\nMore details will be displayed here.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit.\n`

}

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
        `This is mock content for ${props.node.label}.
  \nMore details will be displayed here.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit.\nSed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n\nCurabitur pretium tincidunt lacus. Nulla gravida orci a odio.\nNullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.\n\nInteger in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.\nDonec lobortis risus a elit. Etiam tempor.\n\nUt ullamcorper, ligula eu tempor congue, eros est euismod turpis, id tincidunt sapien risus a quam.\nMaecenas fermentum consequat mi. Donec fermentum.\nPellentesque malesuada nulla a mi.\nDuis sapien sem, aliquet nec, commodo eget, consequat quis, neque.\nAliquam faucibus, elit ut dictum aliquet, felis nisl adipiscing sapien, sed malesuada diam lacus eget erat.\n\nCras mollis scelerisque nunc. Nullam arcu. Aliquam consequat. Curabitur augue lorem, dapibus quis, laoreet et, pretium ac, nisi.\nAenean magna nisl, mollis quis, molestie eu, feugiat in, orci. In hac habitasse platea dictumst.`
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
                    class="child-item-card"
                    @click="emit('select', child)"
                >
                    <div class="child-item-title">
                        <component :is="iconFor(child)" :size="20" />
                        <span>{{ child.label }}</span>
                    </div>
                    <div class="child-item-text">{{ get_summary(child) }}</div>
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
    padding: 2rem 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    background: var(--color-bg-main);
    color: var(--color-text-main);
}

.workspace-header {
    /*margin-bottom: 3em;*/
    margin: 0;
}

.workspace-header h1 {
    /* font-size: 3em; */
    margin: 0;
}

.workspace-header p {
    color: var(--color-text-secondary);
    text-transform: capitalize;
}

.note-content {
    padding: 24px;
    background: var(--color-bg-content);
    color: var(--color-text-content);
    margin: 2em;
    border-radius: 3px;
    font-size: 1.4em;
}

.children-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1.25rem;
    padding: 0;
}

.child-item-title {
    display: flex;
    align-items: center;
    gap: 12px;
}

.child-item-card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 16px;
    background: var(--color-bg-card);
    border-radius: 8px;
    border: 1px solid var(--color-border-card);
    transition: background-color 0.2s ease;
}

.child-item-text {
    color: var(--color-text-secondary);
    font-size: 0.9em;
    line-height: 1.5;
}

.child-item:hover {
    background: var(--color-bg-card-hover);
}

.note-content pre {
    white-space: pre-wrap;
    font-family: inherit;
    line-height: 1.7;
}
</style>
