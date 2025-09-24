import { db } from '@/lib/db'
import { workflowExecutions, executionLogs } from '@/lib/db/schema'
import { generateId } from '@/lib/utils'

export interface ExecutionContext {
  data: any
  variables: Record<string, any>
  executionId: string
}

export interface NodeExecutionResult {
  success: boolean
  data?: any
  error?: string
  nextNodes?: string[]
}

export class WorkflowEngine {
  private executionId: string
  private workflowId: string

  constructor(workflowId: string) {
    this.workflowId = workflowId
    this.executionId = generateId()
  }

  async executeWorkflow(nodes: any[], edges: any[], triggerData: any = {}) {
    try {
      // Create execution record
      await this.createExecutionRecord()

      const context: ExecutionContext = {
        data: triggerData,
        variables: {},
        executionId: this.executionId,
      }

      // Find trigger node (entry point)
      const triggerNode = nodes.find(node => node.data.type === 'trigger')
      if (!triggerNode) {
        throw new Error('No trigger node found')
      }

      // Execute workflow starting from trigger
      await this.executeNode(triggerNode, context, nodes, edges)

      // Mark execution as completed
      await this.updateExecutionStatus('completed')

      return {
        success: true,
        executionId: this.executionId,
      }
    } catch (error) {
      console.error('Workflow execution error:', error)
      await this.updateExecutionStatus('failed', error instanceof Error ? error.message : 'Unknown error')
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        executionId: this.executionId,
      }
    }
  }

  private async executeNode(node: any, context: ExecutionContext, nodes: any[], edges: any[]) {
    await this.logExecution(node.id, 'info', `Executing node: ${node.data.label}`)

    try {
      const result = await this.runNodeLogic(node, context)
      
      if (result.success) {
        await this.logExecution(node.id, 'info', `Node completed successfully`)
        
        // Update context with node output
        if (result.data) {
          context.data = result.data
        }

        // Find and execute next nodes
        if (result.nextNodes) {
          for (const nextNodeId of result.nextNodes) {
            const nextNode = nodes.find(n => n.id === nextNodeId)
            if (nextNode) {
              await this.executeNode(nextNode, context, nodes, edges)
            }
          }
        } else {
          // Find connected nodes
          const connectedEdges = edges.filter(edge => edge.source === node.id)
          for (const edge of connectedEdges) {
            const nextNode = nodes.find(n => n.id === edge.target)
            if (nextNode) {
              await this.executeNode(nextNode, context, nodes, edges)
            }
          }
        }
      } else {
        await this.logExecution(node.id, 'error', `Node failed: ${result.error}`)
        throw new Error(result.error)
      }
    } catch (error) {
      await this.logExecution(node.id, 'error', `Node execution error: ${error}`)
      throw error
    }
  }

  private async runNodeLogic(node: any, context: ExecutionContext): Promise<NodeExecutionResult> {
    switch (node.data.type) {
      case 'trigger':
        return this.executeTriggerNode(node, context)
      
      case 'http':
        return this.executeHttpNode(node, context)
      
      case 'delay':
        return this.executeDelayNode(node, context)
      
      case 'condition':
        return this.executeConditionNode(node, context)
      
      default:
        return {
          success: false,
          error: `Unknown node type: ${node.data.type}`,
        }
    }
  }

  private async executeTriggerNode(node: any, context: ExecutionContext): Promise<NodeExecutionResult> {
    // Trigger nodes just pass data through
    return {
      success: true,
      data: context.data,
    }
  }

  private async executeHttpNode(node: any, context: ExecutionContext): Promise<NodeExecutionResult> {
    try {
      const { method = 'GET', url, headers = {}, body } = node.data.config

      if (!url) {
        return {
          success: false,
          error: 'URL is required for HTTP node',
        }
      }

      // Replace variables in URL and body
      const processedUrl = this.replaceVariables(url, context)
      const processedBody = body ? this.replaceVariables(body, context) : undefined
      const processedHeaders = this.replaceVariablesInObject(headers, context)

      const response = await fetch(processedUrl, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...processedHeaders,
        },
        body: processedBody ? JSON.stringify(processedBody) : undefined,
      })

      const responseData = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: `HTTP ${response.status}: ${responseData.message || 'Request failed'}`,
        }
      }

      return {
        success: true,
        data: responseData,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'HTTP request failed',
      }
    }
  }

  private async executeDelayNode(node: any, context: ExecutionContext): Promise<NodeExecutionResult> {
    const { duration, unit } = node.data.config
    const delayMs = this.convertToMilliseconds(duration, unit)

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: context.data,
        })
      }, delayMs)
    })
  }

  private async executeConditionNode(node: any, context: ExecutionContext): Promise<NodeExecutionResult> {
    try {
      const { condition } = node.data.config
      
      if (!condition) {
        return {
          success: false,
          error: 'Condition is required for condition node',
        }
      }

      // Simple condition evaluation (in a real implementation, use a safe expression evaluator)
      const result = this.evaluateCondition(condition, context)

      return {
        success: true,
        data: context.data,
        nextNodes: result ? ['true'] : ['false'],
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Condition evaluation failed',
      }
    }
  }

  private replaceVariables(text: string, context: ExecutionContext): string {
    return text.replace(/\{\{([^}]+)\}\}/g, (match, key) => {
      const value = this.getNestedValue(context, key.trim())
      return value !== undefined ? String(value) : match
    })
  }

  private replaceVariablesInObject(obj: any, context: ExecutionContext): any {
    if (typeof obj === 'string') {
      return this.replaceVariables(obj, context)
    }
    if (Array.isArray(obj)) {
      return obj.map(item => this.replaceVariablesInObject(item, context))
    }
    if (obj && typeof obj === 'object') {
      const result: any = {}
      for (const [key, value] of Object.entries(obj)) {
        result[key] = this.replaceVariablesInObject(value, context)
      }
      return result
    }
    return obj
  }

  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj)
  }

  private evaluateCondition(condition: string, context: ExecutionContext): boolean {
    // Simple condition evaluation - replace with a proper expression evaluator in production
    try {
      // Replace variables in condition
      const processedCondition = this.replaceVariables(condition, context)
      
      // Basic evaluation (this is simplified - use a proper expression parser in production)
      if (processedCondition.includes('>')) {
        const [left, right] = processedCondition.split('>').map(s => s.trim())
        return parseFloat(left) > parseFloat(right)
      }
      if (processedCondition.includes('<')) {
        const [left, right] = processedCondition.split('<').map(s => s.trim())
        return parseFloat(left) < parseFloat(right)
      }
      if (processedCondition.includes('==')) {
        const [left, right] = processedCondition.split('==').map(s => s.trim())
        return left === right
      }
      
      // Default to truthy evaluation
      return Boolean(processedCondition)
    } catch (error) {
      console.error('Condition evaluation error:', error)
      return false
    }
  }

  private convertToMilliseconds(duration: number, unit: string): number {
    switch (unit) {
      case 'seconds':
        return duration * 1000
      case 'minutes':
        return duration * 60 * 1000
      case 'hours':
        return duration * 60 * 60 * 1000
      default:
        return duration * 1000
    }
  }

  private async createExecutionRecord() {
    await db.insert(workflowExecutions).values({
      workflowId: parseInt(this.workflowId),
      status: 'running',
    })
  }

  private async updateExecutionStatus(status: 'completed' | 'failed', error?: string) {
    await db
      .update(workflowExecutions)
      .set({
        status,
        completedAt: new Date(),
        error,
      })
      .where(eq(workflowExecutions.id, parseInt(this.executionId)))
  }

  private async logExecution(nodeId: string, level: 'info' | 'warn' | 'error', message: string, data?: any) {
    await db.insert(executionLogs).values({
      executionId: this.executionId,
      nodeId,
      level,
      message,
      data,
    })
  }
}
