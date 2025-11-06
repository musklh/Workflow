
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import React from "react";

const NodesPanel = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>节点</CardTitle>
        <CardDescription>将节点拖拽到画布中</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'input')}
          draggable
        >
          输入节点
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'default')}
          draggable
        >
          默认节点
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'output')}
          draggable
        >
          输出节点
        </Button>

        <hr/>

        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'llm')}
          draggable
        >
          <span className="mr-2">🤖</span>
          大模型
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'tool')}
          draggable
        >
          <span className="mr-2">🛠️</span>
          工具
        </Button>
        <Button
          variant="outline"
          className="w-full justify-start"
          onDragStart={(event) => onDragStart(event, 'branch')}
          draggable
        >
          <span className="mr-2">🔀</span>
          条件分支
        </Button>
      </CardContent>
    </Card>
  );
};

export default NodesPanel;
