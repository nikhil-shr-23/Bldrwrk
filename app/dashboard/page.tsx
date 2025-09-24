'use client'

import { useState, useEffect } from 'react'
import { Header } from '@/components/layout/header'
import { WorkflowEditor } from '@/components/workflow/WorkflowEditor'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Workflow, Play, Clock } from 'lucide-react'

export default function DashboardPage() {
  const [workflows, setWorkflows] = useState([])
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchWorkflows()
  }, [])

  const fetchWorkflows = async () => {
    try {
      const response = await fetch('/api/workflows')
      const data = await response.json()
      if (data.success) {
        setWorkflows(data.data)
      }
    } catch (error) {
      console.error('Error fetching workflows:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const createNewWorkflow = async () => {
    try {
      const response = await fetch('/api/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'New Workflow',
          description: 'A new workflow',
          nodes: [],
          edges: []
        })
      })
      
      const data = await response.json()
      if (data.success) {
        setWorkflows([...workflows, data.data])
        setSelectedWorkflow(data.data)
      }
    } catch (error) {
      console.error('Error creating workflow:', error)
    }
  }

  if (selectedWorkflow) {
    return (
      <div className="flex flex-col h-full">
        <Header
          workflowName={selectedWorkflow.name}
          isActive={selectedWorkflow.isActive}
          onToggleActive={() => {
            setSelectedWorkflow({
              ...selectedWorkflow,
              isActive: !selectedWorkflow.isActive
            })
          }}
          onSave={async () => {
            // Save workflow logic
          }}
          onShare={() => {
            // Share workflow logic
          }}
          onRun={async () => {
            // Run workflow logic
          }}
        />
        <div className="flex-1">
          <WorkflowEditor 
            workflow={selectedWorkflow}
            onUpdate={(updatedWorkflow) => setSelectedWorkflow(updatedWorkflow)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header for dashboard overview */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 font-display">
              Workflows
            </h1>
            <p className="text-gray-600 mt-1">
              Create and manage your automation workflows
            </p>
          </div>
          <Button onClick={createNewWorkflow} className="gradient-primary">
            <Plus className="w-4 h-4 mr-2" />
            New Workflow
          </Button>
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="flex-1 p-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        ) : workflows.length === 0 ? (
          <div className="text-center py-12">
            <Workflow className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No workflows yet</h3>
            <p className="text-gray-600 mb-6">
              Create your first workflow to start automating your tasks
            </p>
            <Button onClick={createNewWorkflow} className="gradient-primary">
              <Plus className="w-4 h-4 mr-2" />
              Create Workflow
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workflows.map((workflow: any) => (
              <Card 
                key={workflow.id} 
                className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
                onClick={() => setSelectedWorkflow(workflow)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{workflow.name}</CardTitle>
                    <div className={`w-3 h-3 rounded-full ${
                      workflow.isActive ? 'bg-emerald-500' : 'bg-gray-300'
                    }`} />
                  </div>
                  <CardDescription>{workflow.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Workflow className="w-4 h-4 mr-1" />
                      {workflow.nodes?.length || 0} nodes
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(workflow.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
