import React from 'react';
import Editor from '@monaco-editor/react'

export default function CodeEditor() {
    return (
        <div style={{width: '100%'}}>
            <div style={{ width: '100%' }}>
                <Editor
                    height="100%"
                    defaultLanguage="Javascript"
                    defaultValue='// Code here' 
                />
            </div>
        </div>
    )
}