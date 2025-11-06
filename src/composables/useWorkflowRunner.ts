import { useState } from 'react';
import useWorkflowStore from '@/stores/workflow.store';
import { langGraphService } from '@/services/langgraph.service';
import { toast } from "sonner";

export const useWorkflowRunner = () => {
  const { nodes, edges, setExecutionResult } = useWorkflowStore();
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runWorkflow = async () => {
    setIsRunning(true);
    setError(null);
    setExecutionResult(null); // Clear previous results

    try {
      const inputNode = nodes.find(node => node.type === 'input');
      const initialInput = inputNode?.data?.input || "";
      const result = await langGraphService.compileAndRun(nodes, edges, initialInput);
      setExecutionResult(result);
      toast.success("工作流执行成功！");
    } catch (e: any) {
      console.error("Workflow execution failed:", e);
      const errorMessage = e.message || "发生未知错误";
      setError(errorMessage);
      setExecutionResult({ error: errorMessage });
      toast.error("工作流执行失败", {
        description: errorMessage,
      });
    } finally {
      setIsRunning(false);
    }
  };

  return { runWorkflow, isRunning, error };
};

