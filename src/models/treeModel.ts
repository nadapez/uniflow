import type { InjectionKey } from 'vue'

export type NodeType =
  | 'root'
  | 'folder'
  | 'collection'
  | 'note'
  | 'item'

export interface TreeNode {
  id: string
  label: string
  type: NodeType
  parentId: string | null
  itemKind?: 'note' | 'folder'
}

export interface TreeModel {
  getRootNodes(): TreeNode[]
  getChildren(nodeId: string): TreeNode[]
  getNode(nodeId: string): TreeNode | undefined
}

export const treeModelKey: InjectionKey<TreeModel> = Symbol('TreeModel')
