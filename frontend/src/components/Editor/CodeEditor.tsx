'use client'

import { Editor } from '@monaco-editor/react';

export default function CodeEditor() {
  return (
    <div className="w-full max-w-6xl h-[100vh]">
      <Editor
        height="100%"
        width="100%"
        defaultLanguage='javascript'
        defaultValue='// Some Code here'
        theme='vs-dark'
      />
    </div>
  )
}