// src/stores/workflow.store.ts
import { create } from 'zustand';
import { type Node, type Edge } from 'reactflow';
import { type WorkflowState, type WorkflowActions, type NodeData } from '../types/workflow';
import { localStorageService } from '@/services/localstorage.service';

export type WorkflowStore = WorkflowState & WorkflowActions;

const useWorkflowStore = create<WorkflowStore>((set) => ({
  nodes: [],
  edges: [],
  apiKey: null,
  executionResult: null,
  selectedNodeId: null,
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  addNode: (node) => set((state) => ({ nodes: [...state.nodes, node] })),
  updateNode: (nodeId, data) =>
    set((state) => ({
      nodes: state.nodes.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node
      ),
    })),
  setApiKey: (key) => set({ apiKey: key }),
  setExecutionResult: (result) => set({ executionResult: result }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  clearWorkflow: () => {
    localStorageService.clearWorkflow();
    set({ nodes: [], edges: [] });
  },
  setWorkflow: (workflow) => set({ nodes: workflow.nodes, edges: workflow.edges }),
}));

export default useWorkflowStore;
