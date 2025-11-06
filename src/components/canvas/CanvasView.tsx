import { useCallback, useRef, useMemo } from 'react';
import ReactFlow, { useReactFlow, Node, Controls, Background, BackgroundVariant } from 'reactflow';
import 'reactflow/dist/style.css';

import useWorkflowStore from '@/stores/workflow.store';
import useCanvasControls from '@/composables/useCanvasControls';
import CustomNode from '../nodes/CustomNode';
import LLMNode from '../nodes/LLMNode';
import ToolNode from '../nodes/ToolNode';
import BranchNode from '../nodes/BranchNode';

const CanvasView = () => {
  const { nodes, edges, addNode, setSelectedNodeId } = useWorkflowStore();
  const { onNodesChange, onEdgesChange, onConnect } = useCanvasControls();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  const nodeTypes = useMemo(() => ({
    input: CustomNode,
    default: CustomNode,
    output: CustomNode,
    custom: CustomNode,
    llm: LLMNode,
    tool: ToolNode,
    branch: BranchNode,
  }), []);

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNodeId(node.id);
  }, [setSelectedNodeId]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }
      
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      let newNodeData: NodeData;
      switch (type) {
        case 'llm':
          newNodeData = { name: '大模型', model: 'qwen3-0.6b' };
          break;
        case 'tool':
          newNodeData = { name: '工具', toolName: 'sum' };
          break;
        case 'branch':
          newNodeData = { name: '条件分支' };
          break;
        case 'input':
          newNodeData = { name: '输入节点', job: '开始', emoji: '➡️', input: '' };
          break;
        case 'output':
          newNodeData = { name: '输出节点', job: '结束', emoji: '🏁' };
          break;
        default:
          newNodeData = { name: '默认节点', job: '处理中', emoji: '⚙️' };
      }

      const newNode: Node<NodeData> = {
        id: crypto.randomUUID(),
        type,
        position,
        data: newNodeData,
      };

      addNode(newNode);
    },
    [screenToFlowPosition, addNode]
  );

  return (
    <div 
      style={{ width: '100%', height: '100%' }}
      ref={reactFlowWrapper}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        className="react-flow-canvas"
        proOptions={{ hideAttribution: true }}
      >
        <Controls />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
};

export default CanvasView;
