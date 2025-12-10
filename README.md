# HR Workflow Designer – React + React Flow

This is a small prototype of an HR Workflow Designer module built with **React**, **TypeScript** and **React Flow**.

It implements the core requirements from the assignment PDF: a visual canvas, configurable node types, a mock API layer, and a simple workflow simulation sandbox. fileciteturn0file0

## Tech stack

- Vite + React + TypeScript
- React Flow for the graph canvas
- Local mock API module (no backend needed)

## Features

### 1. Workflow Canvas

- Drag node types from the left sidebar onto the canvas (HTML5 drag & drop).
- Node types:
  - Start node
  - Task node
  - Approval node
  - Automated step node
  - End node
- Connect nodes with edges.
- Select a node to edit its configuration on the right.
- Delete selected node (and its edges) via the **Delete selected** button or keyboard Delete / Backspace.
- Basic validation rule on edges: Start node cannot have incoming edges.

### 2. Node configuration forms

Each node type exposes a dedicated form:

- **Start node**
  - Start title
  - Metadata key–value pairs
- **Task node**
  - Title (required)
  - Description
  - Assignee
  - Due date (simple date field)
  - Custom fields key–value pairs
- **Approval node**
  - Title
  - Approver role (Manager / HRBP / Director)
  - Auto-approve threshold (number)
- **Automated step node**
  - Title
  - Action selection (fetched from mock `/automations`)
  - Dynamic parameter inputs based on selected action
- **End node**
  - End message
  - Summary flag (boolean)

Forms are fully controlled and update the underlying React Flow node data in place.

### 3. Mock API layer

Located in `src/api/mockApi.ts`.

- `getAutomations()` – mocks `GET /automations`, returning a small list of actions (send email, generate doc, etc.).
- `simulateWorkflow(graph)` – mocks `POST /simulate`. It:
  - Validates the workflow using `validateWorkflow` (single Start, at least one End, reachability from Start).
  - Performs a BFS from Start and emits a step-by-step execution log with fake messages per node type.

### 4. Workflow test / sandbox panel

The **Test Workflow** tab on the right:

- Serializes the current React Flow nodes and edges into a `WorkflowGraph`.
- Calls `simulateWorkflow` (mock API).
- Shows:
  - High-level status + validation errors.
  - A monospaced execution log, step per node.

This roughly corresponds to the assignment’s sandbox panel. fileciteturn0file0

## Architecture overview

- `src/App.tsx` – high-level layout: sidebar (node library), central canvas, right inspector/sandbox.
- `src/hooks/useWorkflowGraph.ts` – wraps React Flow node/edge state and exposes:
  - `nodes`, `edges`
  - `onNodesChange`, `onEdgesChange`, `onConnect`
  - `addNode(kind, position?)`
- `src/components/canvas/*`
  - `WorkflowCanvas` – React Flow instance wrapped in `ReactFlowProvider`, handles drag & drop from sidebar.
  - `Sidebar` – node palette.
  - `NodeTypes` – custom React Flow node components for each node type.
- `src/components/forms/*`
  - Individual forms for each node type.
  - `NodeFormPanel` – chooses correct form based on `node.data.type`.
- `src/components/sandbox/SimulationPanel.tsx`
  - Workflow serialization and simulation UI.
- `src/api/mockApi.ts` – mock `/automations` and `/simulate`.
- `src/utils/validation.ts` – structural workflow validation helpers.
- `src/types/workflow.ts` – central TypeScript types for node configs and simulation.

The folder split separates canvas logic, node visuals, forms, API, and validation as requested. fileciteturn0file0

## Running locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start dev server:

   ```bash
   npm run dev
   ```

3. Open the printed URL (usually http://localhost:5173).

No backend server is required.

## Possible extensions

If there was more time, good next steps:

- Export/import workflow JSON from/to a file.
- Undo/redo using a simple history stack.
- Visual validation badges on nodes (e.g. missing assignee, unconfigured automation).
- Auto-layout using a DAG layout algorithm.
- Mini-map and zoom presets from React Flow controls.
- More advanced simulation semantics (branching, conditional routing, failures). fileciteturn0file0
