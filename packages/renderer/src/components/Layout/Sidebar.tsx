
import { AIChat } from '../AIAssistant/AIChat';
import { MERNTools } from '../Tools/MERNTools';
import { FileExplorer } from '../Explorer/FileExplorer';

interface SidebarProps {
  activeTab: string;
}

export function Sidebar({ activeTab }: SidebarProps) {
  return (
    <div className="bg-sidebar h-full text-sm text-gray-300 flex flex-col">
      <div className="px-4 py-2 uppercase text-xs font-semibold tracking-wider text-gray-500 border-b border-panel">
        {activeTab}
      </div>
      <div className="flex-1 overflow-hidden">
        {activeTab === 'explorer' && <FileExplorer />}
        {activeTab === 'search' && <div className="p-4 text-gray-400 text-sm">Search (WIP)</div>}
        {activeTab === 'git' && <div className="p-4 text-gray-400 text-sm">Git Tracking (WIP)</div>}
        {activeTab === 'ai' && <AIChat />}
        {activeTab === 'tools' && <MERNTools />}
      </div>
    </div>
  );
}
