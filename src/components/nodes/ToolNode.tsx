import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import React from 'react';

const ToolNode = ({ data }: NodeProps) => {
  return (
    <Card className="w-64 border-orange-500">
      <Handle type="target" position={Position.Left} />
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          <span className="mr-2 text-2xl">🛠️</span>
          <span>工具</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>工具名: {data.toolName || 'sum'}</div>
      </CardContent>
      <Handle type="source" position={Position.Right} />
    </Card>
  );
};

export default memo(ToolNode);
