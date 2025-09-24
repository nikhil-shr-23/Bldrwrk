import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { workflows } from '@/lib/db/schema'
import { WorkflowEngine } from '@/lib/workflow/engine'
import { eq } from 'drizzle-orm'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Get workflow (bypass auth for now)
    const workflow = await db
      .select()
      .from(workflows)
      .where(eq(workflows.id, parseInt(params.id)))
      .limit(1)

    if (workflow.length === 0) {
      return NextResponse.json(
        { message: 'Workflow not found' },
        { status: 404 }
      )
    }

    if (!workflow[0].isActive) {
      return NextResponse.json(
        { message: 'Workflow is not active' },
        { status: 400 }
      )
    }

    // Parse trigger data from request body
    const body = await request.json().catch(() => ({}))
    const triggerData = body.data || {}

    // Execute workflow
    const engine = new WorkflowEngine(params.id)
    const result = await engine.executeWorkflow(
      workflow[0].nodes as any[],
      workflow[0].edges as any[],
      triggerData
    )

    return NextResponse.json({
      success: result.success,
      data: {
        executionId: result.executionId,
        status: result.success ? 'completed' : 'failed',
        error: result.error,
      },
    })
  } catch (error) {
    console.error('Error executing workflow:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
