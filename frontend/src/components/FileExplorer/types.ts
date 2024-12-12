export interface TreeNode {
    id: string;
    name: string;
    type: 'file' | 'directory';
    language?: string;
    changeMade?: boolean;
    children?: TreeNode[];
}

export interface FileExplorer {
    tree: TreeNode;
    onFileSelect?: (node: TreeNode) => void;
}

export interface IndividualTreeNode {
    node: TreeNode;
    depth: number;
    onNodeClick: (node: TreeNode) => void;
}