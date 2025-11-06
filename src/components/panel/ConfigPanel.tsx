import useWorkflowStore from "@/stores/workflow.store";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

const ConfigPanel = () => {
  const { nodes, selectedNodeId, updateNode, setSelectedNodeId } = useWorkflowStore();
  
  const selectedNode = nodes.find(node => node.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>节点配置</CardTitle>
          <CardDescription>点击节点以编辑其属性</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const handleUpdate = (field: string, value: string) => {
    updateNode(selectedNodeId!, { [field]: value });
  };

  const handleClose = () => {
    setSelectedNodeId(null);
  };

  const renderFields = () => {
    if (!selectedNode) return null;

    switch (selectedNode.type) {
      case 'input':
        return (
          <div className="space-y-2">
            <Label htmlFor="input">输入内容</Label>
            <Textarea
              id="input"
              value={selectedNode.data.input || ''}
              onChange={(e) => handleUpdate('input', e.target.value)}
              placeholder="请输入工作流的初始内容"
              rows={5}
            />
          </div>
        );
      case 'llm':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="modelName">模型名称</Label>
              <Input
                id="modelName"
                value={selectedNode.data.model || ''}
                onChange={(e) => handleUpdate('model', e.target.value)}
                placeholder="例如: gpt-4"
              />
            </div>
          </>
        );
      
      case 'tool':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="toolName">工具名称</Label>
              <Input
                id="toolName"
                value={selectedNode.data.toolName || ''}
                onChange={(e) => handleUpdate('toolName', e.target.value)}
                placeholder="例如: sum"
              />
            </div>
          </>
        );
      
      case 'branch':
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="condition">条件表达式</Label>
              <Input
                id="condition"
                value={selectedNode.data.condition || ''}
                onChange={(e) => handleUpdate('condition', e.target.value)}
                placeholder="例如: x > 10"
              />
            </div>
          </>
        );
      
      default:
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="name">节点名称</Label>
              <Input
                id="name"
                value={selectedNode.data.name || ''}
                onChange={(e) => handleUpdate('name', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job">描述</Label>
              <Input
                id="job"
                value={selectedNode.data.job || ''}
                onChange={(e) => handleUpdate('job', e.target.value)}
              />
            </div>
          </>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>节点配置</CardTitle>
          <Button variant="ghost" size="sm" onClick={handleClose}>
            ✕
          </Button>
        </div>
        <CardDescription>
          {selectedNode.data.name || '未命名节点'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {renderFields()}
      </CardContent>
    </Card>
  );
};

export default ConfigPanel;

