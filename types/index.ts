export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Workflow {
  id: string
  name: string
  description?: string
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  isActive: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface WorkflowNode {
  id: string
  type: NodeType
  position: { x: number; y: number }
  data: NodeData
}

export interface WorkflowEdge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
}

export type NodeType = 'trigger' | 'http' | 'delay' | 'condition' | 'transform' | 'webhook'

export interface NodeData {
  label: string
  config: Record<string, any>
}

export interface HttpNodeData extends NodeData {
  config: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE'
    url: string
    headers?: Record<string, string>
    body?: string
    timeout?: number
  }
}

export interface DelayNodeData extends NodeData {
  config: {
    duration: number
    unit: 'seconds' | 'minutes' | 'hours'
  }
}

export interface ConditionNodeData extends NodeData {
  config: {
    condition: string
    truePath?: string
    falsePath?: string
  }
}

export interface TriggerNodeData extends NodeData {
  config: {
    triggerType: 'manual' | 'webhook' | 'schedule'
    schedule?: string
  }
}

export interface WorkflowExecution {
  id: string
  workflowId: string
  status: ExecutionStatus
  startedAt: Date
  completedAt?: Date
  error?: string
  logs: ExecutionLog[]
}

export type ExecutionStatus = 'pending' | 'running' | 'completed' | 'failed' | 'cancelled'

export interface ExecutionLog {
  id: string
  nodeId: string
  timestamp: Date
  level: 'info' | 'warn' | 'error'
  message: string
  data?: Record<string, any>
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
