import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { useWorkflowRunner } from '@/composables/useWorkflowRunner';
import useWorkflowStore from '@/stores/workflow.store';
import { toast } from 'sonner';

const Toolbar = () => {
  const { runWorkflow, isRunning } = useWorkflowRunner();
  const { nodes, edges, clearWorkflow, setWorkflow } = useWorkflowStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const workflow = { nodes, edges };
    const jsonString = JSON.stringify(workflow, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('工作流已导出！');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          const workflow = JSON.parse(text);
          if (workflow.nodes && workflow.edges) {
            setWorkflow(workflow);
            toast.success('工作流已成功导入！');
          } else {
            toast.error('导入失败', { description: '无效的工作流文件格式。' });
          }
        } catch (error) {
          toast.error('导入失败', { description: '无法解析 JSON 文件。' });
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 p-2 bg-background rounded-lg shadow-md border flex gap-2">
      <Button onClick={runWorkflow} disabled={isRunning}>
        {isRunning ? '运行中...' : '运行工作流'}
      </Button>
      <Button onClick={handleExport} variant="outline">导出</Button>
      <Button onClick={handleImportClick} variant="outline">导入</Button>
      <Button onClick={clearWorkflow} variant="destructive">清空</Button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".json"
      />
    </div>
  );
};

export default Toolbar;

