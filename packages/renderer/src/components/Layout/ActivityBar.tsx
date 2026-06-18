import { Files, Search, GitBranch, Blocks, Settings, Bot } from 'lucide-react';

interface ActivityBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function ActivityBar({ activeTab, setActiveTab }: ActivityBarProps) {
  const tabs = [
    { id: 'explorer', icon: Files },
    { id: 'search', icon: Search },
    { id: 'git', icon: GitBranch },
    { id: 'ai', icon: Bot },
    { id: 'tools', icon: Blocks },
  ];

  return (
    <div className="w-12 bg-activityBar h-full flex flex-col justify-between items-center py-2 shrink-0">
      <div className="flex flex-col gap-4">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-3 rounded-xl transition-all duration-300 relative group ${isActive ? 'text-accent bg-accent/10 shadow-[inset_2px_0_0_0_var(--tw-colors-accent)]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
            >
              <Icon size={24} strokeWidth={isActive ? 2 : 1.5} className={isActive ? 'drop-shadow-glow' : 'group-hover:scale-110 transition-transform'} />
            </button>
          );
        })}
      </div>
      
      <div className="flex flex-col gap-4">
        <button className="p-3 rounded-xl text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-all duration-300 group">
          <Settings size={24} strokeWidth={1.5} className="group-hover:rotate-45 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}
