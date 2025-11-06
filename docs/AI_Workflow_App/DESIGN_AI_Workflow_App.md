# Design Document: AI Workflow React Project

## 1. 整体架构图 (Overall Architecture)

```mermaid
graph TD
    subgraph Browser
        subgraph Component Layer (UI)
            A[App Layout]
            B[Canvas View]
            C[Toolbar]
            D[Nodes Panel]
            E[Settings Panel]
            F[Node Components]
        end

        subgraph Composable Layer (Business Logic Hooks)
            G[useWorkflowStore]
            H[useCanvasControls]
            I[useWorkflowRunner]
            J[usePersistence]
        end

        subgraph Service Layer (External Interactions)
            K[LangGraph Service]
            L[LocalStorage Service]
        end
    end

    %% Dependencies
    A --> B & C & D & E
    B --> F

    C --> H
    D --> H
    E --> G & J

    B --> H

    G & H & I & J --- K & L

    subgraph External Libraries
        Lib1[React Flow]
        Lib2[Zustand]
        Lib3[LangChain.js]
    end

    H -- Manages --> Lib1
    G -- Uses --> Lib2
    K -- Wraps --> Lib3

```

## 2. 分层设计 (Layered Design)

我们严格遵循 **Service / Composable / Component** 三层架构。

### 2.1. Component Layer (组件层)

-   **职责**: 纯 UI 展示，不包含任何业务逻辑。接收 `props` 并渲染，通过回调函数向上层传递用户事件。
-   **技术**: React, Shadcn/UI, React Flow 提供的 UI 组件。
-   **核心模块**:
    -   `AppLayout.tsx`: 应用主布局，包含工具栏、侧边栏和主画布区域。
    -   `CanvasView.tsx`: `ReactFlow` 组件的容器，负责渲染画布、节点和边。
    -   `Toolbar.tsx`: 包含“运行”、“保存”、“清空”等全局操作按钮。
    -   `NodesPanel.tsx`: 显示可拖拽到画布上的节点类型列表。
    -   `SettingsPanel.tsx`: 用于配置全局设置，如 API Key。
    -   `CustomNode.tsx`: 自定义的 React Flow 节点组件，用于展示不同类型的 AI 节点。

### 2.2. Composable Layer (逻辑组合层)

-   **职责**: 业务逻辑的核心。通过自定义 Hooks (`use...`) 编排状态和行为，连接 Service 层和 Component 层。
-   **技术**: React Hooks, Zustand。
-   **核心模块**:
    -   `useWorkflowStore.ts`: (Zustand Store) 应用的核心状态管理。存储 `React Flow` 的节点 (`nodes`)、边 (`edges`) 以及其他全局状态（如 API Key, 运行状态）。提供原子化的更新 `actions`。
    -   `useCanvasControls.ts`: 封装与 `React Flow` 实例的交互逻辑。例如，`onNodesChange`, `onEdgesChange`, `onConnect`, `addNode` 等。它会调用 `useWorkflowStore` 中的 `actions` 来更新状态。
    -   `useWorkflowRunner.ts`: 负责将当前画布上的节点和边转换为一个可执行的 `LangGraph` 实例。它会调用 `LangGraphService` 来编译和运行工作流，并将结果更新回 `useWorkflowStore`。
    -   `usePersistence.ts`: 负责工作流的持久化。它会订阅 `useWorkflowStore` 的状态变化，并在变化时调用 `LocalStorageService` 保存状态。应用初始化时，它会负责从 `LocalStorageService` 加载数据。

### 2.3. Service Layer (服务层)

-   **职责**: 封装所有与外部世界的交互，提供与 UI 无关的纯粹功能。
-   **技术**: TypeScript, LangChain.js, Web APIs (`localStorage`)。
-   **核心模块**:
    -   `services/langgraph.service.ts`: 封装所有与 `@langchain/langgraph` 相关的逻辑。
        -   `compileGraph(nodes, edges)`: 接收节点和边的数据，构建并返回一个可运行的 `LangGraph` 实例。
        -   `runGraph(graph, inputs)`: 接收一个 `LangGraph` 实例和输入数据，执行它并返回结果。
    -   `services/localstorage.service.ts`: 封装对浏览器 `localStorage` 的读写操作。
        -   `saveWorkflow(state)`: 将工作流状态（节点、边等）序列化为 JSON 并保存。
        -   `loadWorkflow()`: 从 `localStorage` 读取并反序列化工作流状态。

## 3. 数据流向图 (Data Flow)

**用户添加一个新节点:**

1.  **Component**: 用户从 `NodesPanel` 拖拽一个节点类型到 `CanvasView` 上。
2.  **React Flow**: 触发 `onDrop` 和 `onDragOver` 事件。
3.  **Composable (`useCanvasControls`)**: `onDrop` 事件处理函数被调用。它计算出新节点的位置，并调用 `useWorkflowStore.getState().addNode(...)`。
4.  **Zustand (`useWorkflowStore`)**: `addNode` action 更新 `nodes` 数组，状态变更。
5.  **React**: 订阅了 `useWorkflowStore` 的 `CanvasView` 组件自动重新渲染，显示出新的节点。
6.  **Composable (`usePersistence`)**: `useEffect` 侦测到 `nodes` 状态变化，调用 `LocalStorageService.saveWorkflow(...)` 进行持久化。

**用户点击“运行”按钮:**

1.  **Component**: 用户点击 `Toolbar` 上的 "Run" 按钮。
2.  **Composable (`useWorkflowRunner`)**: "Run" 按钮的 `onClick` 事件调用 `runWorkflow()` 函数。
3.  **`runWorkflow()` 内部**:
    a.  从 `useWorkflowStore` 获取当前的 `nodes` 和 `edges`。
    b.  调用 `LangGraphService.compileGraph(nodes, edges)`，得到一个 `LangGraph` 实例。
    c.  （可选）从输入节点获取输入数据。
    d.  调用 `LangGraphService.runGraph(graph, inputs)`，异步等待结果。
    e.  将运行结果或错误信息，通过 `useWorkflowStore.getState().setExecutionResult(...)` 更新到状态中。
4.  **Zustand (`useWorkflowStore`)**: `executionResult` 状态更新。
5.  **React**: 订阅了该状态的组件（如 `ResultPanel`）自动更新，向用户显示结果。

## 4. 接口契约定义 (Interface Contracts)

```typescript
// src/stores/workflow.store.ts
interface WorkflowState {
  nodes: Node[];
  edges: Edge[];
  apiKey: string | null;
  executionResult: any;
  setApiKey: (key: string) => void;
  addNode: (node: Node) => void;
  // ... other actions
}

// src/services/langgraph.service.ts
interface ILangGraphService {
  compileGraph(nodes: Node[], edges: Edge[]): Promise<any>; // Returns a LangGraph instance
  runGraph(graph: any, inputs: Record<string, any>): Promise<any>; // Returns execution result
}

// src/services/localstorage.service.ts
interface IPersistenceService {
  saveWorkflow(state: Pick<WorkflowState, 'nodes' | 'edges'>): void;
  loadWorkflow(): Pick<WorkflowState, 'nodes' | 'edges'> | null;
}
```
