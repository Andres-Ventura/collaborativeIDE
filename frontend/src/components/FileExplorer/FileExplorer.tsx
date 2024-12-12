'use client'

import React, { useState } from 'react';
import { FileExplorer, IndividualTreeNode, TreeNode } from './types';
import sampleTreeData from './sampleData';
import FileExplorerNavigation from '../Navbar/FileExplorerNavigation';
import { ChevronDown, ChevronRight, Folder, File } from 'lucide-react';


{/* Could have an true tree DS of filenodes each with there
different type of file stored and presented as single
line of files. This will follow the paradigm of a tree D.S
but with addition delete operations */}

{/* 
                Display files and folders in a tree structure (UI)
                Show icons for files/folders (UI/UX)
                Handle expanding/collapsing folders (UI)
                Handle file selection (UI/UX)
*/}

// Individual tree node component
function TreeNodeComponent ({node, depth, onNodeClick}: IndividualTreeNode) {
    const [isExpanded, setIsExpanded] = useState(false)
    
    // Handle if folder is expanded or not
    const handleToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (node.type === 'directory') {
            setIsExpanded(!isExpanded)
        }
    }

    // Get icon color based on file language
    const getIconColor = (language?: string) => {
        switch (language?.toLowerCase()) {
            case "typescript":
                return 'text-blue-500';
            case "javascript":
                return 'text-yellow-500';
            case "html":
                return "text-white-500";
            case "python":
                return "text-green-500";
            default:
                break;
        }
    }

    // render tree structure
    return (
        <div>
            <div
                className={`flex items-center py-1 px-2 hover:bg-gray-100 cursor-pointer 
                ${node.changeMade ? 'font-medium': ''}`}
                style={{ paddingLeft: `${depth * 16}px` }}
                onClick={() => onNodeClick(node)}
            >   

                {/* Directories */}
                {node.type === 'directory' && (
                    <span className="mr-1" onClick={handleToggle}>
                        { isExpanded ? (
                            <ChevronDown className='w-4 h-4'/>
                        ) : (
                            <ChevronRight className='w-4 h-4'/>
                        )}
                    </span>
                )}

                {/*  File/Folder Icon */}
                {node.type === 'directory' ? (
                    <Folder className="w-4 h-4 mr-2 text-blue-500"/>
                ) : (
                    <File className={`w-4 ${getIconColor(node.language)}`}/>
                )}
            </div>
        </div>
    ) 
}

// Main FileExplorer component
function FileExplorerSection({tree, onFileSelect}: FileExplorer) {
    const handleNodeClick = (node: TreeNode) => {
        if (node.type === 'file' && onFileSelect) {
            onFileSelect(node)
        }
    }

    return (
        <div>
            {/* Nav bar for file search icons: File, Search, Source Control, Extensions, v tab */}
            <FileExplorerNavigation/>

            {/* Rest of file content. Just handle main project folder for now */}
            <TreeNodeComponent node={tree} depth={0} onNodeClick={handleNodeClick}/>
        </div>
    )
}

export default function AppFileExplorerSection() {
    return (
        <div>
            <FileExplorerSection tree={sampleTreeData} onFileSelect={}/>
        </div>
    )
}
