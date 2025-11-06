import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useWorkflowStore from '@/stores/workflow.store';
import React from 'react';

const ResultPanel = () => {
  const executionResult = useWorkflowStore((state) => state.executionResult);

  const renderResult = () => {
    if (!executionResult) {
      return <p className="text-sm text-muted-foreground">尚未执行工作流。</p>;
    }

    // Check for a top-level error first (e.g., from the runner hook)
    if (typeof executionResult === 'object' && 'error' in executionResult && executionResult.error) {
       return <pre className="text-sm text-red-500 bg-destructive/10 p-2 rounded-md whitespace-pre-wrap">{`执行失败: ${executionResult.error}`}</pre>;
    }

    return (
      <pre className="text-sm bg-muted/50 p-2 rounded-md whitespace-pre-wrap">
        {JSON.stringify(executionResult, null, 2)}
      </pre>
    );
  };

  return (
    <div className="p-4 h-full">
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>运行结果</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow overflow-auto">
          {renderResult()}
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultPanel;

