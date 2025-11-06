import { type Node, type Edge } from 'reactflow';
import { StateGraph, END } from "@langchain/langgraph";
import { ChatOllama } from "@langchain/ollama";
import { type NodeData } from '@/types/workflow';

// Define the state for our graph
interface AppState {
  input: string;
  result?: string;
}

// Tool registry
const toolRegistry = {
  add: (a: number, b: number): number => a + b,
  subtract: (a: number, b: number): number => a - b,
  delete: (a: number, b: number): string => `Tool 'delete' called with ${a} and ${b}, but it's not implemented yet.`,
};

class LangGraphService {
  // Note: We don't initialize the LLM here anymore, 
  // as it depends on the model name from the node data.

  private createLLMNode(modelName: string|undefined|"qwen3:4b", systemMessage?: string) {
    const llm = new ChatOllama({
      baseUrl: "http://localhost:11434", // Default Ollama URL
      model: modelName as string,
    });

    // This is a placeholder for a more complex LLM node creator
    return async (state: AppState) => {
      // Here you would use the modelName and systemMessage to configure the LLM
      const response = await llm.invoke(state.input);
      return { result: response.content.toString() };
    };
  }

  private createToolNode(toolName: string) {
    return async (state: AppState) => {
      if (!(toolName in toolRegistry)) {
        return { result: `Unknown tool: ${toolName}` };
      }
      const tool = toolRegistry[toolName as keyof typeof toolRegistry];

      // The tool arguments are expected to be in state.result as a JSON string
      // from a preceding LLM node. e.g., '{"a": 5, "b": 3}'
      if (!state.result) {
        return { result: "Error: No result from previous node to use as tool input." };
      }

      try {
        const args = JSON.parse(state.result);
        const { a, b } = args;

        if (typeof a !== 'number' || typeof b !== 'number') {
          return { result: "Error: Invalid arguments. 'a' and 'b' must be numbers." };
        }
        
        const result = tool(a, b);
        return { result: String(result) };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
        return { result: `Error executing tool ${toolName}: ${errorMessage}` };
      }
    };
  }

  public async compileAndRun(nodes: Node<NodeData>[], edges: Edge[], initialInput: string): Promise<any> {
    const graph = new StateGraph<AppState>({
      channels: {
        input: { value: (x, y) => y, default: () => "" },
        result: { value: (x, y) => y, default: () => undefined },
      }
    });

    const nodeMap = new Map(nodes.map(node => [node.id, node]));

    // Add nodes to the graph
    nodes.forEach(node => {
      switch (node.type) {
        case 'llm':
          if (node.data.model) {
            graph.addNode(node.id, this.createLLMNode(node.data.model, node.data.systemMessage));
          }
          break;
        case 'tool':
          if (node.data.toolName) {
            graph.addNode(node.id, this.createToolNode(node.data.toolName));
          }
          break;
        case 'branch':
          // Conditional branch logic would be added here
          break;
        // The input and output nodes must also be added to the graph.
        // They act as pass-through nodes to define the start and end.
        case 'input':
          graph.addNode(node.id, (state) => state);
          break;
        case 'output':
          graph.addNode(node.id, (state) => state);
          break;
      }
    });

    const startNode = nodes.find(node => node.type === 'input');
    if (startNode) {
      graph.setEntryPoint(startNode.id);
    }

    // Connect nodes
    for (const edge of edges) {
      const sourceNode = nodeMap.get(edge.source);
      if (sourceNode?.type === 'branch') {
        // Conditional edge logic would go here
        // For now, we'll just connect to the 'yes' handle
        graph.addConditionalEdges(edge.source, (state: AppState) => {
            return edge.target;
        }, {
            [edge.target]: edge.target
        });
      } else {
        graph.addEdge(edge.source, edge.target);
      }
    }

    // All paths that don't have an outgoing edge should end, except for the output node
    for (const node of nodes) {
        const isEndNode = !edges.some(edge => edge.source === node.id);
        if (isEndNode && node.type !== 'input' && node.type !== 'output') {
             graph.addEdge(node.id, END);
        }
    }


    const runnable = graph.compile();
    
    return await runnable.invoke({ input: initialInput });
  }
}

export const langGraphService = new LangGraphService();

