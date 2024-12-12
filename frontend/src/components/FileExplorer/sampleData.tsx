import { TreeNode } from "./types";

const sampleTreeData: TreeNode = {
    id: 'root',
    name: 'collaborateAI',
    type: 'directory',
    children: [
        {
            id: 'frontend',
            name: 'frontend',
            type: 'directory',
            children: [
                {
                    id: 'index',
                    name: 'index.tsx',
                    type: 'file',
                    language: 'typescript',
                    changeMade: true
                },
                {
                    id: 'style',
                    name: 'style.css',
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
                    name: 'routes.py',
                    type: 'file',
                    language: 'python',
                    changeMade: true
                },
                {
                    id: 'user',
                    name: 'user.py',
                    type: 'file',
                    language: 'python',
                    changeMade: false
                }
            ]
        }
        
    ]
}

export default sampleTreeData