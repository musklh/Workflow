# TODO Document: AI Workflow React Project

本文档列出了当前项目完成后，建议的后续开发事项和待办任务，以便您方便地接手和继续推进。

---

### **P0: 核心功能完善 (Core Feature Enhancement)**

**目标**: 将项目从 Demo 状态推进到具备真实 AI 能力的原型。

-   **[ ] 任务1: 实现真实的 `LangGraphService`**
    -   **描述**: 当前的 `LangGraphService` 是一个返回模拟数据的桩函数。需要将其替换为真实的 `LangChain.js` `@langchain/langgraph` 逻辑。
    -   **操作指引**:
        1.  **修改 `services/langgraph.service.ts` 文件。**
        2.  在 `compileGraph` 方法中，你需要遍历 `nodes` 和 `edges`，根据节点的类型和连接关系，使用 `StateGraph` 或相关 API 来构建一个真正的 `graph` 对象。
        3.  在 `runGraph` 方法中，你需要调用 `graph.stream()` 或 `graph.invoke()` 来执行真实的 AI 调用。
        4.  这可能需要你定义一个管理 LLM 实例（如 `ChatOpenAI`）的地方，并处理 API 密钥。

-   **[ ] 任务2: API 密钥管理**
    -   **描述**: 目前没有输入 API 密钥的地方。需要添加一个 UI 元素，让用户可以输入他们的 OpenAI (或其他) API 密钥，并将其保存在 `Zustand` store 和 `localStorage` 中。
    -   **操作指引**:
        1.  在 `SettingsPanel.tsx` (或者 `Toolbar.tsx`) 中添加一个 `<input>` 组件。
        2.  使其 `onChange` 事件调用 `useWorkflowStore` 中的 `setApiKey` action。
        3.  在 `usePersistence.ts` 中添加对 `apiKey` 的持久化保存和加载。
        4.  在 `LangGraphService` 中能够访问到这个 `apiKey` 并用它来初始化 LLM。

---

### **P1: 用户体验优化 (User Experience Polish)**

-   **[ ] 任务3: 丰富节点类型和数据**
    -   **描述**: 目前所有节点都使用同一个 `CustomNode` 组件，并且有相同的 `data` 结构。需要定义更多样的节点类型（如 Prompt 节点、Tool 节点），并为它们创建不同的 UI 和数据字段。
    -   **操作指引**:
        1.  在 `src/components/nodes` 目录下创建更多种类的节点组件。
        2.  在 `CanvasView.tsx` 的 `nodeTypes` 中注册它们。
        3.  更新 `NodesPanel.tsx` 以便可以拖拽不同类型的节点。
        4.  更新 `onDrop` 逻辑，为不同类型的节点创建不同的初始 `data`。

-   **[ ] 任务4: 节点配置面板**
    -   **描述**: 用户目前无法配置节点（例如，修改一个 Prompt 节点的内容）。需要实现点击节点时，弹出一个配置面板，允许用户编辑该节点的 `data`。
    -   **操作指引**:
        1.  创建一个 `ConfigPanel.tsx` 组件。
        2.  在 `CanvasView.tsx` 中，监听 `onNodeClick` 事件。
        3.  当节点被点击时，将被点击节点的 `id` 和 `data` 保存到一个 `Zustand` 状态中。
        4.  `ConfigPanel` 订阅这个状态，并根据数据显示出对应的配置项。
        5.  在 `ConfigPanel` 中修改配置后，调用 store 的 action 来更新对应节点的 `data`。

-   **[ ] 任务5: 完善 UI 和交互**
    -   **描述**: 当前的 UI 比较基础。可以使用 `Shadcn/UI` 的组件（如 `Button`, `Card`, `Input`）来美化 `Toolbar` 和 `NodesPanel`，并添加加载状态、错误提示等交互反馈。

---

### **P2: 架构与未来规划 (Architecture & Future Planning)**

-   **[ ] 任务6: (可选) 迁移到后端执行**
    -   **描述**: 为了安全和性能，长远来看，工作流的执行应该放在后端服务器上。
    -   **操作指引**:
        1.  创建一个 Node.js (如 Express 或 Fastify) 后端项目。
        2.  将 `LangGraphService` 的逻辑迁移到后端，并通过 API 接口暴露。
        3.  前端通过 `fetch` 调用后端 API 来执行工作流。
