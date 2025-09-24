'use client'

import { useState } from 'react'
import { Node } from 'reactflow'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Settings, Trash2, Copy } from 'lucide-react'

interface NodePanelProps {
  node: Node
  onUpdate: (node: Node) => void
}

export function NodePanel({ node, onUpdate }: NodePanelProps) {
  const [nodeData, setNodeData] = useState(node.data)

  const handleSave = () => {
    onUpdate({
      ...node,
      data: nodeData,
    })
  }

  const handleDelete = () => {
    // Handle node deletion
  }

  const handleDuplicate = () => {
    // Handle node duplication
  }

  const renderNodeConfig = () => {
    switch (nodeData.type) {
      case 'trigger':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="trigger-type">Trigger Type</Label>
              <select
                id="trigger-type"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={nodeData.triggerType || 'manual'}
                onChange={(e) => setNodeData({ ...nodeData, triggerType: e.target.value })}
              >
                <option value="manual">Manual Trigger</option>
                <option value="webhook">Webhook</option>
                <option value="schedule">Schedule</option>
              </select>
            </div>
            {nodeData.triggerType === 'schedule' && (
              <div>
                <Label htmlFor="schedule">Schedule (Cron)</Label>
                <Input
                  id="schedule"
                  placeholder="0 9 * * 1-5"
                  value={nodeData.schedule || ''}
                  onChange={(e) => setNodeData({ ...nodeData, schedule: e.target.value })}
                />
              </div>
            )}
          </div>
        )

      case 'http':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="method">HTTP Method</Label>
              <select
                id="method"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={nodeData.method || 'GET'}
                onChange={(e) => setNodeData({ ...nodeData, method: e.target.value })}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div>
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                placeholder="https://api.example.com/data"
                value={nodeData.url || ''}
                onChange={(e) => setNodeData({ ...nodeData, url: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="headers">Headers (JSON)</Label>
              <textarea
                id="headers"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={3}
                placeholder='{"Content-Type": "application/json"}'
                value={nodeData.headers || ''}
                onChange={(e) => setNodeData({ ...nodeData, headers: e.target.value })}
              />
            </div>
            {nodeData.method !== 'GET' && (
              <div>
                <Label htmlFor="body">Request Body</Label>
                <textarea
                  id="body"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows={4}
                  placeholder='{"key": "value"}'
                  value={nodeData.body || ''}
                  onChange={(e) => setNodeData({ ...nodeData, body: e.target.value })}
                />
              </div>
            )}
          </div>
        )

      case 'delay':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                type="number"
                placeholder="5"
                value={nodeData.duration || ''}
                onChange={(e) => setNodeData({ ...nodeData, duration: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="unit">Unit</Label>
              <select
                id="unit"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={nodeData.unit || 'seconds'}
                onChange={(e) => setNodeData({ ...nodeData, unit: e.target.value })}
              >
                <option value="seconds">Seconds</option>
                <option value="minutes">Minutes</option>
                <option value="hours">Hours</option>
              </select>
            </div>
          </div>
        )

      case 'condition':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="condition">Condition</Label>
              <textarea
                id="condition"
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows={3}
                placeholder="data.value > 100"
                value={nodeData.condition || ''}
                onChange={(e) => setNodeData({ ...nodeData, condition: e.target.value })}
              />
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center text-gray-500 py-4">
            No configuration available for this node type.
          </div>
        )
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 font-display">
          Node Configuration
        </h3>
        <div className="flex items-center space-x-2">
          <Button size="sm" variant="ghost" onClick={handleDuplicate}>
            <Copy className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={handleDelete}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Node Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-gray-700">
            {nodeData.label}
          </CardTitle>
          <CardDescription className="text-xs text-gray-500">
            Type: {nodeData.type}
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Configuration */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-gray-700 flex items-center">
            <Settings className="w-4 h-4 mr-2" />
            Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderNodeConfig()}
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button onClick={handleSave} className="w-full gradient-primary">
        Save Changes
      </Button>
    </div>
  )
}
