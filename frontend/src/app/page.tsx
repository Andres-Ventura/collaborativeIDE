"use client"

import CodeEditor from "@/components/Editor/CodeEditor";
import FileExplorer from "@/components/FileExplorer/FileExplorer";

export default function Home() {
  return (
    <div className="flex h-screen">
      <FileExplorer />
      <div className="flex-1">
        <CodeEditor />
      </div>
      {/* Collaboration Component */}
      {/* Terminal Integration */}
      {/* Live chat integration */}
    </div>
  );
}