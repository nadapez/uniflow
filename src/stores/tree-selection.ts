import { defineStore } from 'pinia';
import type { TreeNode } from '../models/tree-model';

export const useTreeSelectionStore = defineStore('treeSelection', {
  state: () => ({
    selected: {} as Record<string, TreeNode | null>
  }),
  actions: {
    selectNode(treeId: string, node: TreeNode | null) {
      this.selected[treeId] = node;
    },
    clearSelection(treeId: string) {
      this.selected[treeId] = null;
    }
  }
});
