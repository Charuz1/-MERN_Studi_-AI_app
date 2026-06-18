import { useState, useCallback } from 'react';

interface SplitPaneProps {
  children: [React.ReactNode, React.ReactNode];
  initialSizes?: [number, number];
  minSizes?: [number, number];
  split?: 'vertical' | 'horizontal';
  className?: string;
}

export function SplitPane({
  children,
  initialSizes = [50, 50],
  minSizes = [10, 10],
  split = 'vertical',
  className = ''
}: SplitPaneProps) {
  const [sizes, setSizes] = useState(initialSizes);

  const startDragging = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    
    const startPos = split === 'vertical' ? e.clientX : e.clientY;
    const startSizes = [...sizes];

    const onMouseMove = (e: MouseEvent) => {
      const currentPos = split === 'vertical' ? e.clientX : e.clientY;
      const delta = currentPos - startPos;
      
      // Calculate percentage change based on window size (simplified)
      const containerSize = split === 'vertical' ? window.innerWidth : window.innerHeight;
      const deltaPercent = (delta / containerSize) * 100;
      
      const newSize0 = startSizes[0] + deltaPercent;
      const newSize1 = startSizes[1] - deltaPercent;

      if (newSize0 >= minSizes[0] && newSize1 >= minSizes[1]) {
        setSizes([newSize0, newSize1]);
      }
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  }, [sizes, split, minSizes]);

  return (
    <div className={`flex ${split === 'vertical' ? 'flex-row' : 'flex-col'} w-full h-full ${className}`}>
      <div style={{ flex: `${sizes[0]} 1 0%`, minWidth: split === 'vertical' ? minSizes[0] : 0, minHeight: split === 'horizontal' ? minSizes[0] : 0 }} className="overflow-hidden">
        {children[0]}
      </div>
      
      <div 
        className={`bg-panel hover:bg-accent hover:opacity-50 transition-colors z-10 ${split === 'vertical' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize'}`}
        onMouseDown={startDragging}
      />
      
      <div style={{ flex: `${sizes[1]} 1 0%`, minWidth: split === 'vertical' ? minSizes[1] : 0, minHeight: split === 'horizontal' ? minSizes[1] : 0 }} className="overflow-hidden">
        {children[1]}
      </div>
    </div>
  );
}
