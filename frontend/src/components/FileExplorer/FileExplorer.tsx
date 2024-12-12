'use client'

import React, { useCallback, useState } from 'react';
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
function TreeNodeComponent({ node, depth, onNodeClick }: IndividualTreeNode) {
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
                ${node.changeMade ? 'font-medium' : ''}`}
                style={{ paddingLeft: `${depth * 16}px` }}
                onClick={() => onNodeClick(node)}
            >

                {/* Directories */}
                {node.type === 'directory' && (
                    <span className="mr-1" onClick={handleToggle}>
                        {isExpanded ? (
                            <ChevronDown className='w-4 h-4' />
                        ) : (
                            <ChevronRight className='w-4 h-4' />
                        )}
                    </span>
                )}

                {/*  File/Folder Icon */}
                {node.type === 'directory' ? (
                    <Folder className="w-4 h-4 mr-2 text-blue-500" />
                ) : (
                    <File className={`w-4 ${getIconColor(node.language)}`} />
                )}

                {/* File/Directory name */}
                <span className="flex-1">{node.name}</span>

                {/* Change indicator */}
                {node.changeMade && (
                    <span className="ml-2 text-xs text-blue-500">●</span>
                )}

                {/* Language badge */}
                {node.language && (
                    <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-1 rounded">
                        {node.language}
                    </span>
                )}
            </div>

            {node.type === 'directory' && isExpanded && node.children && (
                    <div>
                        {node.children.map(child => (
                            <TreeNodeComponent
                                key={child.id}
                                node={child}
                                depth={depth + 1}
                                onNodeClick={onNodeClick}
                            />
                        ))}
                    </div>
                )}
        </div>
    )
}

// Main FileExplorer component
function FileExplorerSection({ tree, onFileSelect }: FileExplorer) {
    const [width, setWidth] = useState(288)
    const [isResizing, setIsResizing] = useState(false);

    const startResizing = useCallback((mouseDownEvent: React.MouseEvent) => {
        mouseDownEvent.preventDefault();
        setIsResizing(true);
    }, [])
    
    const stopResizing = useCallback(() => {
        setIsResizing(false);
    }, []) 

    const handleNodeClick = (node: TreeNode) => {
        if (node.type === 'file' && onFileSelect) {
            onFileSelect(node)
        }
    }

    return (
        <div className=" border bg-black rounded shadow-sm">
            <div className="border-b bg-gray-50 font-medium">
            <FileExplorerNavigation />
            </div>
            <div className="max-h-[600px] overflow-y-auto">
                <TreeNodeComponent
                    node={tree}
                    depth={0}
                    onNodeClick={handleNodeClick}
                />
            </div>
        </div>
    );
}

export default function AppFileExplorerSection() {
    const handleFileSelect = (node: TreeNode) => {
        console.log('Selected file:', node.name);
    }

    return (
        <div>
            <FileExplorerSection tree={sampleTreeData} onFileSelect={handleFileSelect} />
        </div>
    )
}
