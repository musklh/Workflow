import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const CustomNode = ({ data, selected }: NodeProps) => {
  return (
    <Card className="w-64 relative">
      <Handle type="target" position={Position.Left} />
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          {data.emoji && <span className="mr-2 text-2xl">{data.emoji}</span>}
          <span>{data.name || '未命名节点'}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>{data.job || '自定义任务'}</div>
      </CardContent>
      <Handle type="source" position={Position.Right} />
    </Card>
  );
};

export default memo(CustomNode);
