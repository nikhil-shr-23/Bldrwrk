'use client'

import { useCallback, useState } from 'react'
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  MiniMap,
  NodeTypes,
  EdgeTypes,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { CustomNode } from './CustomNode'
import { CustomEdge } from './CustomEdge'
import { NodePanel } from './NodePanel'
import { Plus, Maximize2, ZoomOut, ZoomIn, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

const nodeTypes: NodeTypes = {
  custom: CustomNode,
}

const edgeTypes: EdgeTypes = {
  custom: CustomEdge,
}

interface WorkflowEditorProps {
  workflow: any
  onUpdate: (workflow: any) => void
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'custom',
    position: { x: 250, y: 100 },
    data: {
      label: 'When chat message received',
      type: 'trigger',
      icon: '💬',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
    },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 250, y: 250 },
    data: {
      label: 'AI Agent - Tools Agent',
      type: 'ai-agent',
      icon: '🤖',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
      inputs: [
        { label: 'Chat Model *', type: 'text' },
        { label: 'Memory', type: 'text' },
        { label: 'Tool', type: 'text' },
      ],
    },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 250, y: 400 },
    data: {
      label: 'If',
      type: 'condition',
      icon: '=',
      color: 'bg-emerald-100',
      borderColor: 'border-emerald-300',
      outputs: [
        { label: 'true', type: 'success' },
        { label: 'false', type: 'error' },
      ],
    },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 100, y: 550 },
    data: {
      label: 'Success - Send message',
      type: 'action',
      icon: '💚',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
    },
  },
  {
    id: '5',
    type: 'custom',
    position: { x: 400, y: 550 },
    data: {
      label: 'Failure - Send message',
      type: 'action',
      icon: '💚',
      color: 'bg-gray-100',
      borderColor: 'border-gray-300',
    },
  },
]

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    type: 'custom',
    animated: true,
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    type: 'custom',
    animated: true,
  },
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    sourceHandle: 'true',
    type: 'custom',
    animated: true,
  },
  {
    id: 'e3-5',
    source: '3',
    target: '5',
    sourceHandle: 'false',
    type: 'custom',
    animated: true,
  },
]

export function WorkflowEditor({ workflow, onUpdate }: WorkflowEditorProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])

  return (
    <div className="flex h-full bg-gray-50">
      {/* Main Canvas */}
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          attributionPosition="bottom-left"
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
          <Controls position="bottom-left">
            <Button variant="ghost" size="sm">
              <Maximize2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </Controls>
          <MiniMap
            position="bottom-right"
            nodeColor={(node) => {
              switch (node.data.type) {
                case 'trigger':
                  return '#8B5CF6'
                case 'ai-agent':
                  return '#6366F1'
                case 'condition':
                  return '#10B981'
                case 'action':
                  return '#F59E0B'
                default:
                  return '#6B7280'
              }
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
          />
        </ReactFlow>

        {/* Add Node Button */}
        <Button
          className="absolute top-4 right-4 z-10"
          size="sm"
          variant="outline"
        >
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {/* Node Properties Panel */}
      {selectedNode && (
        <div className="w-80 bg-white border-l border-gray-200 p-4">
          <NodePanel node={selectedNode} onUpdate={(updatedNode) => {
            setNodes((nds) =>
              nds.map((node) =>
                node.id === updatedNode.id ? updatedNode : node
              )
            )
            setSelectedNode(updatedNode)
          }} />
        </div>
      )}
    </div>
  )
}
