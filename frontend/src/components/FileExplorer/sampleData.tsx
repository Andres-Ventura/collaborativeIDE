import { TreeNode } from "./types";

const sampleTreeData: TreeNode = {
    id: 'root',
    name: 'workspace',
    type: 'directory',
    children: [
        {
            id: 'frontend',
            name: 'frontend',
            type: 'directory',
            children: [
                {
                    id: 'index',
                    name: 'index',
                    type: 'file',
                    language: 'typescript',
                    changeMade: true
                },
                {
                    id: 'style',
                    name: 'style',
                    type: 'file',
                    language: 'css',
                    changeMade: false
                }
            ]
        },
        {
            id: 'backend',
            name: 'backend',
            type: 'directory',
            children: [
                {
                    id: 'routes',
                    name: 'routes',
                    type: 'file',
                    language: 'python',
                    changeMade: true
                },
                {
                    id: 'user',
                    name: 'user',
                    type: 'file',
                    language: 'python',
                    changeMade: false
                }
            ]
        }
        
    ]
}

export default sampleTreeData