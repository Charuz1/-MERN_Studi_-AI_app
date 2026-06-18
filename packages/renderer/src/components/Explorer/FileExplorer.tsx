import { useState, useEffect, useCallback } from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, RefreshCw } from 'lucide-react';

interface FileItem {
  name: string;
  isDirectory: boolean;
  path: string;
  children?: FileItem[];
  expanded?: boolean;
}

interface FileExplorerProps {
  rootPath?: string;
}

const fileIcon = (name: string) => {
  const ext = name.split('.').pop()?.toLowerCase();
  const colors: Record<string, string> = {
    ts: 'text-blue-400', tsx: 'text-blue-400', js: 'text-yellow-400',
    jsx: 'text-yellow-400', json: 'text-amber-500', css: 'text-pink-400',
    html: 'text-orange-400', md: 'text-gray-400', env: 'text-green-400',
  };
  return colors[ext || ''] || 'text-gray-400';
};

function FileNode({ item, depth, onSelect }: { item: FileItem; depth: number; onSelect: (path: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [children, setChildren] = useState<FileItem[]>([]);

  const toggle = async () => {
    if (!item.isDirectory) {
      onSelect(item.path);
      return;
    }
    if (!expanded && children.length === 0) {
      const entries: { name: string; isDirectory: boolean }[] = await (window as any).api.readDir(item.path);
      setChildren(
        entries
          .sort((a, b) => (b.isDirectory ? 1 : 0) - (a.isDirectory ? 1 : 0) || a.name.localeCompare(b.name))
          .filter(e => !['node_modules', '.git', 'dist', 'dist-packager'].includes(e.name))
          .map(e => ({ name: e.name, isDirectory: e.isDirectory, path: `${item.path}\\${e.name}` }))
      );
    }
    setExpanded(v => !v);
  };

  return (
    <div>
      <div
        onClick={toggle}
        className="flex items-center gap-1.5 px-2 py-[3px] hover:bg-white/5 cursor-pointer rounded group select-none"
        style={{ paddingLeft: `${8 + depth * 14}px` }}
      >
        {item.isDirectory ? (
          <>
            <span className="text-gray-500 w-3 shrink-0">
              {expanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            </span>
            {expanded
              ? <FolderOpen size={14} className="text-accent shrink-0" />
              : <Folder size={14} className="text-accent/70 shrink-0" />}
          </>
        ) : (
          <>
            <span className="w-3 shrink-0" />
            <File size={13} className={`${fileIcon(item.name)} shrink-0`} />
          </>
        )}
        <span className={`text-[13px] truncate ${item.isDirectory ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-200'}`}>
          {item.name}
        </span>
      </div>
      {expanded && children.map(child => (
        <FileNode key={child.path} item={child} depth={depth + 1} onSelect={onSelect} />
      ))}
    </div>
  );
}

export function FileExplorer({ rootPath = 'C:\\Users\\2021ICTS61\\Downloads\\pro3' }: FileExplorerProps) {
  const [root, setRoot] = useState<FileItem[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const loadRoot = useCallback(async () => {
    if (!(window as any).api) return;
    const entries: { name: string; isDirectory: boolean }[] = await (window as any).api.readDir(rootPath);
    setRoot(
      entries
        .sort((a, b) => (b.isDirectory ? 1 : 0) - (a.isDirectory ? 1 : 0) || a.name.localeCompare(b.name))
        .filter(e => !['node_modules', '.git', 'dist', 'dist-packager'].includes(e.name))
        .map(e => ({ name: e.name, isDirectory: e.isDirectory, path: `${rootPath}\\${e.name}` }))
    );
  }, [rootPath]);

  useEffect(() => {
    loadRoot();
  }, [loadRoot]);

  const handleNewFile = async () => {
    const fileName = prompt('New file name:');
    if (!fileName) return;
    const filePath = `${rootPath}\\${fileName}`;
    await (window as any).api.writeFile(filePath, '');
    loadRoot();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2 border-b border-panel">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Explorer</span>
        <div className="flex gap-2">
          <button onClick={handleNewFile} title="New File" className="text-gray-500 hover:text-accent transition-colors">
            <Plus size={15} />
          </button>
          <button onClick={loadRoot} title="Refresh" className="text-gray-500 hover:text-accent transition-colors">
            <RefreshCw size={13} />
          </button>
        </div>
      </div>
      <div className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 px-4 py-2 truncate">
        {rootPath.split('\\').pop()}
      </div>
      <div className="flex-1 overflow-y-auto pb-4">
        {root.map(item => (
          <FileNode key={item.path} item={item} depth={0} onSelect={setSelectedFile} />
        ))}
      </div>
      {selectedFile && (
        <div className="px-3 py-1.5 border-t border-panel text-[10px] text-gray-500 truncate">
          {selectedFile}
        </div>
      )}
    </div>
  );
}
