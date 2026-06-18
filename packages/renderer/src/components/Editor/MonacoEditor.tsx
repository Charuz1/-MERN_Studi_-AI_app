import Editor from '@monaco-editor/react';

export function MonacoEditor() {
  return (
    <div className="w-full h-full bg-[#1e1e1e]">
      <Editor
        height="100%"
        defaultLanguage="typescript"
        defaultValue="// Welcome to MERN Studio AI
import React from 'react';

export default function App() {
  return <div>Hello World</div>;
}
"
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: 'on',
          padding: { top: 16 }
        }}
      />
    </div>
  );
}
