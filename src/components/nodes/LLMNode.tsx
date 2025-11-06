import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import React from 'react';

const LLMNode = ({ data }: NodeProps) => {
  return (
    <Card className="w-64 border-blue-500">
      <Handle type="target" position={Position.Left} />
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          <span className="mr-2 text-2xl">🤖</span>
          <span>大模型</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>模型: {data.modelName || 'gpt-4'}</div>
      </CardContent>
      <Handle type="source" position={Position.Right} />
    </Card>
  );
};

export default memo(LLMNode);
