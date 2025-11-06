
import React from 'react';
import CanvasView from '../canvas/CanvasView';
import NodesPanel from '../panel/NodesPanel';
import Toolbar from '../toolbar/Toolbar';
import ResultPanel from '../panel/ResultPanel';
import ConfigPanel from '../panel/ConfigPanel';


const AppLayout = () => {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <header className="h-12 border-b flex items-center p-4">
        <Toolbar />
      </header>
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r p-4 flex flex-col gap-4">
          <NodesPanel />
          <ResultPanel />
        </aside>
        <main className="flex-1">
          <CanvasView />
        </main>
        <aside className="w-80 border-l p-4 overflow-y-auto">
          <ConfigPanel />
        </aside>
      </div>
    </div>
  );
};

export default AppLayout;
