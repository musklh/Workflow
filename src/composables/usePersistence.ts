import { useEffect, useRef } from 'react';
import useWorkflowStore from '@/stores/workflow.store';
import { localStorageService } from '@/services/localstorage.service';

const usePersistence = () => {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();
  const isInitialLoad = useRef(true);

  // Load from local storage on initial mount
  useEffect(() => {
    const loadedState = localStorageService.loadWorkflow();
    if (loadedState) {
      setNodes(loadedState.nodes);
      setEdges(loadedState.edges);
    }
    isInitialLoad.current = false;
  }, [setNodes, setEdges]);

  // Save to local storage on changes
  useEffect(() => {
    // We don't want to save the initial empty state on load
    if (isInitialLoad.current) {
      return;
    }
    
    localStorageService.saveWorkflow(nodes, edges);
  }, [nodes, edges]);
};

export default usePersistence;
