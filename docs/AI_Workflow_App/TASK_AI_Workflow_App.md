# Task Breakdown: AI Workflow React Project

本文件将 `DESIGN` 文档中描述的架构拆分为一系列可执行的原子任务。任务按依赖关系和开发阶段进行排序。

---

## Epic 1: 项目基础结构搭建 (Project Foundation Setup)

**目标**: 建立项目的基本目录结构、核心状态管理和持久化服务。

### **Task 1.1: 创建项目目录结构**
-   **输入契约**: 无。
-   **输出契约**:
    -   创建以下目录: `src/components`, `src/composables`, `src/services`, `src/stores`, `src/types`。
-   **实现约束**: 遵循 `DESIGN` 文档中的模块划分。
-   **验收标准**: 所有指定的目录都已在 `src` 文件夹下成功创建。

### **Task 1.2: 实现 Zustand 状态存储 (`useWorkflowStore`)**
-   **输入契约**: 任务 1.1 完成。
-   **输出契约**:
    -   创建 `src/stores/workflow.store.ts` 文件。
    -   Store 中包含 `nodes`, `edges`, `apiKey` 等状态。
    -   Store 中包含 `setNodes`, `setEdges`, `setApiKey`, `addNode` 等基础 actions。
-   **实现约束**: 使用 `zustand` 库。状态和 Action 的类型定义需符合 `reactflow` 的 `Node` 和 `Edge` 类型。
-   **验收标准**: Zustand store 可以被创建和基础的 actions 可以被调用，状态能够按预期更新。

### **Task 1.3: 实现本地存储服务 (`LocalStorageService`)**
-   **输入契约**: 任务 1.1 完成。
-   **输出契约**:
    -   创建 `src/services/localstorage.service.ts` 文件。
    -   实现 `saveWorkflow(nodes, edges)` 函数，可将节点和边数组序列化并存入 `localStorage`。
    -   实现 `loadWorkflow()` 函数，可从 `localStorage` 读取数据并反序列化为节点和边数组。
-   **实现约束**: 使用浏览器 `localStorage` API，并处理可能的 JSON 解析错误。
-   **验收标准**: 可以成功将节点/边数据存入和读出 `localStorage`。

---

## Epic 2: UI 布局与画布核心 (UI Layout & Canvas Core)

**目标**: 搭建应用的基本 UI 框架，并集成 React Flow 画布。

### **Task 2.1: 实现主应用布局 (`AppLayout`)**
-   **输入契约**: 任务 1.1 完成, `Shadcn/UI` 已配置。
-   **输出契约**:
    -   创建 `src/components/layout` 目录。
    -   创建 `AppLayout.tsx` 组件，使用 CSS Grid 或 Flexbox 划分出左侧面板、主画布区域和顶部工具栏的占位区域。
-   **实现约束**: 使用 `div` 或基础 `shadcn/ui` 组件作为占位符。
-   **验收标准**: 页面被划分为清晰的三个区域，布局稳定。

### **Task 2.2: 集成 React Flow 画布 (`CanvasView`)**
-   **输入契约**: 任务 1.2, 2.1 完成。
-   **输出契约**:
    -   创建 `src/components/canvas/CanvasView.tsx` 组件。
    -   在该组件内部，使用 `<ReactFlowProvider>` 和 `<ReactFlow>` 组件渲染一个空白的画布。
    -   从 `useWorkflowStore` 中读取 `nodes` 和 `edges` 并传递给 `ReactFlow` 组件。
-   **实现约束**: 安装并导入 `reactflow/dist/style.css` 样式。
-   **验收标准**: 页面主区域显示一个可以平移和缩放的空白 React Flow 画布。

### **Task 2.3: 连接画布与状态 (`useCanvasControls`)**
-   **输入契约**: 任务 1.2, 2.2 完成。
-   **输出契约**:
    -   创建 `src/composables/useCanvasControls.ts` 自定义 Hook。
    -   实现 `onNodesChange` 和 `onEdgesChange` 事件处理器，并使用 Zustand store 提供的 actions 更新状态。
    -   将这些处理器应用到 `CanvasView` 中的 `<ReactFlow>` 组件上。
-   **实现约束**: 使用 `reactflow` 提供的 `applyNodeChanges` 和 `applyEdgeChanges` 辅助函数。
-   **验收标准**: 用户可以在画布上拖动节点（如果有的话），画布状态的变更会同步到 Zustand store 中。

### **Task 2.4: 实现数据持久化 (`usePersistence`)**
-   **输入契约**: 任务 1.2, 1.3 完成。
-   **输出契约**:
    -   创建 `src/composables/usePersistence.ts` 自定义 Hook。
    -   该 Hook 在应用加载时调用 `LocalStorageService.loadWorkflow()` 初始化 Zustand store。
    -   该 Hook 使用 `useEffect` 订阅 store 中 `nodes` 和 `edges` 的变化，并在变化时调用 `LocalStorageService.saveWorkflow()`。
-   **验收标准**: 刷新页面后，画布上的节点和边能够恢复到刷新前的状态。

---

## Epic 3: 核心交互功能 (Core Interactive Features)

**目标**: 实现添加、连接节点等核心的画布交互功能。

### **Task 3.1: 实现节点面板 (`NodesPanel`)**
-   **输入契约**: 任务 2.1 完成。
-   **输出契约**:
    -   创建 `src/components/panel/NodesPanel.tsx` 组件。
    -   面板中静态展示几种可用的节点类型（例如，“输入”、“大模型”、“输出”）。
    -   每个节点类型都设置为可拖拽 (`draggable=true`)。
-   **实现约束**: 使用 `onDragStart` 事件来传递节点类型数据。
-   **验收标准**: 节点面板显示在左侧，并且其中的元素可以被拖动。

### **Task 3.2: 实现拖拽添加节点**
-   **输入契约**: 任务 2.3, 3.1 完成。
-   **输出契约**:
    -   在 `CanvasView` 组件中实现 `onDragOver` 和 `onDrop` 事件处理器。
    -   在 `useCanvasControls` Hook 中添加 `addNode` 逻辑，该逻辑在 `onDrop` 时被调用，根据拖拽数据创建一个新节点并更新到 store 中。
-   **实现约束**: 需要正确处理屏幕坐标到 React Flow 画布坐标的转换。
-   **验收标准**: 用户可以从 `NodesPanel` 拖拽一个节点类型到画布上，并在鼠标松开的位置创建一个新的节点。

### **Task 3.3: 实现节点连接**
-   **输入契约**: 任务 2.3 完成。
-   **输出契约**:
    -   在 `useCanvasControls` Hook 中实现 `onConnect` 事件处理器。
    -   当用户连接两个节点时，调用 `reactflow` 的 `addEdge` 辅助函数，并将新的边更新到 store 中。
-   **实现约束**: 无。
-   **验收标准**: 用户可以从一个节点的 handle 拖拽到另一个节点的 handle，成功创建一条边。

---

## Epic 4: 工作流执行 (Workflow Execution)

**目标**: 将画布上的可视化图谱转换为可执行的 LangGraph 实例并运行。

### **Task 4.1: 实现 LangGraph 服务 (`LangGraphService`)**
-   **输入契约**: 任务 1.1 完成。
-   **输出契约**:
    -   创建 `src/services/langgraph.service.ts` 文件。
    -   实现 `compileGraph(nodes, edges)` 的**桩函数 (Stub)**，目前仅打印节点和边的数据并返回一个模拟的成功信息。
    -   实现 `runGraph(graph, inputs)` 的**桩函数 (Stub)**，目前仅返回一个硬编码的模拟结果。
-   **实现约束**: 接口定义需与 `DESIGN` 文档一致。
-   **验收标准**: 服务中的函数可以被成功调用。

### **Task 4.2: 实现工作流运行器 (`useWorkflowRunner`)**
-   **输入契约**: 任务 1.2, 4.1 完成。
-   **输出契约**:
    -   创建 `src/composables/useWorkflowRunner.ts` 自定义 Hook。
    -   该 Hook 暴露一个 `runWorkflow` 函数。
    -   `runWorkflow` 函数从 store 获取节点和边，调用 `LangGraphService.compileGraph` 和 `LangGraphService.runGraph`，并将结果更新回 store。
-   **验收标准**: 调用 `runWorkflow` 后，Zustand store 中的 `executionResult` 状态被更新为模拟结果。

### **Task 4.3: 实现“运行”按钮功能**
-   **输入契约**: 任务 2.1, 4.2 完成。
-   **输出契约**:
    -   创建 `src/components/toolbar/Toolbar.tsx` 组件。
    -   添加一个“运行”按钮，其 `onClick` 事件调用 `useWorkflowRunner` 提供的 `runWorkflow` 函数。
    -   在界面某处显示 `useWorkflowStore` 中的 `executionResult` 状态。
-   **验收标准**: 点击“运行”按钮后，界面上会显示出 `LangGraphService` 桩函数返回的模拟结果。
