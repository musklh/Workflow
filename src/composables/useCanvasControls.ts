import { useCallback } from 'react';
import { 
  useStore, 
  getConnectedEdges,
  Edge,
  Node,
  Connection,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from 'reactflow';

import useWorkflowStore from '@/stores/workflow.store';

const useCanvasControls = () => {
  const { nodes, edges, setNodes, setEdges } = useWorkflowStore();

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const deletedNodeChanges = changes.filter(change => change.type === 'remove');
      if (deletedNodeChanges.length > 0) {
        const deletedNodeIds = deletedNodeChanges.map(change => change.id);
        const connectedEdges = getConnectedEdges(nodes.filter(node => deletedNodeIds.includes(node.id)), edges);
        const remainingEdges = edges.filter(edge => !connectedEdges.includes(edge));
        setEdges(remainingEdges);
      }
      setNodes(applyNodeChanges(changes, nodes));
    },
    [nodes, edges, setNodes, setEdges]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      setEdges(applyEdgeChanges(changes, edges));
    },
    [edges, setEdges]
  );

  const onConnect: OnConnect = useCallback(
    (connection) => {
      setEdges(addEdge(connection, edges));
    },
    [edges, setEdges]
  );

  return {
    onNodesChange,
    onEdgesChange,
    onConnect,
  };
};

export default useCanvasControls;
