import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { workflows } from '@/lib/db/schema'

export async function GET(request: NextRequest) {
  try {
    // For now, get all workflows (bypass auth)
    const allWorkflows = await db
      .select()
      .from(workflows)

    return NextResponse.json({
      success: true,
      data: allWorkflows,
    })
  } catch (error) {
    console.error('Error fetching workflows:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, nodes = [], edges = [] } = body

    if (!name) {
      return NextResponse.json(
        { message: 'Workflow name is required' },
        { status: 400 }
      )
    }

    // Create workflow with userId = 1 for now (bypass auth)
    const newWorkflow = await db
      .insert(workflows)
      .values({
        name,
        description,
        nodes,
        edges,
        userId: 1, // Default user ID for now
      })
      .returning()

    return NextResponse.json({
      success: true,
      data: newWorkflow[0],
    })
  } catch (error) {
    console.error('Error creating workflow:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
