// src/types/workflow.ts
import { type Node, type Edge } from 'reactflow';

export interface ExecutionResult {
  [key: string]: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    result?: any;
    error?: string;
  };
}

export type NodeData = {
  name: string;
  job?: string;
  emoji?: string;
  input?: string; // For input node
  model?: string; // For LLM node
  systemMessage?: string; // For LLM node
  toolName?: string; // For Tool node
  condition?: string; // For Branch node
};

export interface WorkflowState {
  nodes: Node<NodeData>[];
  edges: Edge[];
  apiKey: string | null;
  executionResult: ExecutionResult | { error: string } | null;
  selectedNodeId: string | null;
}

export interface WorkflowActions {
  setNodes: (nodes: Node<NodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  addNode: (node: Node<NodeData>) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateNode: (id: string, data: Partial<NodeData>) => void;
  setApiKey: (apiKey: string | null) => void;
  setExecutionResult: (result: ExecutionResult | { error: string } | null) => void;
  setSelectedNodeId: (id: string | null) => void;
  clearWorkflow: () => void;
  setWorkflow: (workflow: { nodes: Node<NodeData>[], edges: Edge[] }) => void;
}

export type WorkflowStore = WorkflowState & WorkflowActions;
