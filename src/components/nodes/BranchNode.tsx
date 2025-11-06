import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import React from 'react';

const BranchNode = ({ data }: NodeProps) => {
  return (
    <Card className="w-64 border-purple-500">
      <Handle type="target" position={Position.Left} />
      <CardHeader>
        <CardTitle className="text-lg flex items-center">
          <span className="mr-2 text-2xl">🔀</span>
          <span>条件分支</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>条件: {data.condition || '...'}</div>
      </CardContent>
      <Handle type="source" position={Position.Right} id="yes" style={{ top: 'auto', bottom: '20px' }}/>
      <Handle type="source" position={Position.Right} id="no" style={{ top: 'auto', bottom: '80px' }}/>
    </Card>
  );
};

export default memo(BranchNode);
