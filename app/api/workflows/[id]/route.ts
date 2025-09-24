import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { workflows } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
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

    return NextResponse.json({
      success: true,
      data: workflow[0],
    })
  } catch (error) {
    console.error('Error fetching workflow:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, description, nodes, edges, isActive } = body

    const updatedWorkflow = await db
      .update(workflows)
      .set({
        name,
        description,
        nodes,
        edges,
        isActive,
        updatedAt: new Date(),
      })
      .where(eq(workflows.id, parseInt(params.id)))
      .returning()

    if (updatedWorkflow.length === 0) {
      return NextResponse.json(
        { message: 'Workflow not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: updatedWorkflow[0],
    })
  } catch (error) {
    console.error('Error updating workflow:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const deletedWorkflow = await db
      .delete(workflows)
      .where(eq(workflows.id, parseInt(params.id)))
      .returning()

    if (deletedWorkflow.length === 0) {
      return NextResponse.json(
        { message: 'Workflow not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Workflow deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting workflow:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
