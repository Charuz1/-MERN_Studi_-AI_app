import { Database, Plus, Play, Settings2 } from 'lucide-react';

export function MERNTools() {
  const tools = [
    { title: 'Project Generator', desc: 'Scaffold React + Express monorepo', icon: Plus },
    { title: 'Schema Builder', desc: 'Design Mongoose models visually', icon: Database },
    { title: 'API Tester', desc: 'Test Express endpoints', icon: Play },
    { title: 'Env Manager', desc: 'Manage .env variables safely', icon: Settings2 },
  ];

  return (
    <div className="flex flex-col h-full bg-sidebar">
      <div className="p-4 border-b border-panel">
        <h2 className="text-sm font-semibold text-gray-200 tracking-wide">MERN DEVELOPER TOOLS</h2>
        <p className="text-xs text-gray-500 mt-1">Accelerate your workflow</p>
      </div>
      <div className="p-4 flex flex-col gap-3 overflow-y-auto">
        {tools.map((tool, idx) => (
          <button key={idx} className="glass p-4 rounded-xl text-left hover:bg-white/5 hover:border-accent/50 transition-all group flex flex-col gap-2">
            <div className="flex items-center gap-2 text-accent group-hover:text-white transition-colors">
              <tool.icon size={18} />
              <span className="text-sm font-medium">{tool.title}</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">{tool.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
