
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

const nodes: TreeNode[] = [
  // Root entries
  { id: 'collections', label: 'Collections', type: 'root', parentId: null },
  { id: 'notes', label: 'Notes', type: 'root', parentId: null },
  { id: 'folders', label: 'Folders', type: 'root', parentId: null },
  { id: 'recent', label: 'Recent', type: 'root', parentId: null },

  // Collections
  {
    id: 'music',
    label: 'Music Theory',
    type: 'collection',
    parentId: 'collections',
    itemKind: 'note'
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    type: 'collection',
    parentId: 'collections',
    itemKind: 'note'
  },

  // Collection items
  {
    id: 'music-1',
    label: 'Harmony',
    type: 'item',
    parentId: 'music'
  },
  {
    id: 'music-2',
    label: 'Counterpoint',
    type: 'item',
    parentId: 'music'
  },
  {
    id: 'phil-1',
    label: 'Plato',
    type: 'item',
    parentId: 'philosophy'
  },

  // Folders
  {
    id: 'personal',
    label: 'Personal',
    type: 'folder',
    parentId: 'folders'
  },
  {
    id: 'research',
    label: 'Research',
    type: 'folder',
    parentId: 'folders'
  },

  // Nested folder
  {
    id: 'reading',
    label: 'Reading',
    type: 'folder',
    parentId: 'personal'
  },

  // Notes
  {
    id: 'note-1',
    label: 'Ideas about learning',
    type: 'note',
    parentId: 'reading'
  },
  {
    id: 'note-2',
    label: 'My daily journal',
    type: 'note',
    parentId: 'personal'
  },
  {
    id: 'note-3',
    label: 'Music and mathematics',
    type: 'note',
    parentId: 'research'
  }
]

export function getRootNodes(): TreeNode[] {
  return nodes.filter(node => node.type === 'root')
}

export function getChildren(nodeId: string): TreeNode[] {
  if (nodeId === 'notes') {
    return nodes.filter(node => node.type === 'note')
  }

  if (nodeId === 'recent') {
    return nodes.filter(node => node.type === 'note').slice(0, 3)
  }

  return nodes.filter(node => node.parentId === nodeId)
}

export function getNode(nodeId: string): TreeNode | undefined {
  return nodes.find(node => node.id === nodeId)
}
