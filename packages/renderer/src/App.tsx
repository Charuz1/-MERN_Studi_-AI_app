import { useState } from 'react';
import { ActivityBar } from './components/Layout/ActivityBar';
import { Sidebar } from './components/Layout/Sidebar';
import { SplitPane } from './components/Layout/SplitPane';
import { MonacoEditor } from './components/Editor/MonacoEditor';
import { Terminal } from './components/Terminal/Terminal';

function App() {
  const [activeTab, setActiveTab] = useState('explorer');

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      <ActivityBar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex overflow-hidden">
        <SplitPane initialSizes={[20, 80]} minSizes={[150, 400]} split="vertical">
          <Sidebar activeTab={activeTab} />
          
          <div className="flex-1 h-full flex flex-col bg-background relative">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none" />
            <div className="flex bg-panel border-b border-sidebar">
              <div className="px-5 py-2.5 bg-background border-t-2 border-t-accent text-sm text-gray-200 font-medium">
                App.tsx
              </div>
              <div className="px-5 py-2.5 text-sm text-gray-500 hover:bg-background/50 hover:text-gray-300 transition-colors cursor-pointer">
                index.ts
              </div>
            </div>
            
            <div className="flex-1 overflow-hidden relative">
              <SplitPane initialSizes={[70, 30]} minSizes={[100, 100]} split="horizontal">
                <MonacoEditor />
                <div className="glass h-full border-t border-sidebar flex flex-col shadow-2xl z-10">
                  <div className="px-4 py-2 flex gap-6 text-[11px] font-bold uppercase tracking-widest text-gray-500 border-b border-sidebar/50 bg-panel/30">
                    <button className="hover:text-accent transition-colors">Terminal</button>
                    <button className="text-accent shadow-glow transition-colors">Output</button>
                    <button className="hover:text-accent transition-colors">Debug Console</button>
                  </div>
                  <div className="flex-1 overflow-hidden relative">
                    <Terminal />
                  </div>
                </div>
              </SplitPane>
            </div>
          </div>
        </SplitPane>
      </div>
    </div>
  );
}

export default App;
