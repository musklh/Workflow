// src/services/localstorage.service.ts
import { type Node, type Edge } from 'reactflow';

const WORKFLOW_STORAGE_KEY = 'ai-workflow-state';

type StoredWorkflowState = {
  nodes: Node[];
  edges: Edge[];
};

class LocalStorageService {
  public saveWorkflow(nodes: Node[], edges: Edge[]): void {
    try {
      const state: StoredWorkflowState = { nodes, edges };
      const serializedState = JSON.stringify(state);
      localStorage.setItem(WORKFLOW_STORAGE_KEY, serializedState);
    } catch (error) {
      console.error("Failed to save workflow to local storage:", error);
    }
  }

  public loadWorkflow(): StoredWorkflowState | null {
    try {
      const serializedState = localStorage.getItem(WORKFLOW_STORAGE_KEY);
      if (serializedState === null) {
        return null;
      }
      return JSON.parse(serializedState) as StoredWorkflowState;
    } catch (error) {
      console.error("Failed to load workflow from local storage:", error);
      return null;
    }
  }

  public clearWorkflow(): void {
    try {
      localStorage.removeItem(WORKFLOW_STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear workflow from local storage:", error);
    }
  }
}

export const localStorageService = new LocalStorageService();
