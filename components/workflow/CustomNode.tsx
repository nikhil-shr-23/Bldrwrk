'use client'

import { Handle, Position } from 'reactflow'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CustomNodeProps {
  data: {
    label: string
    type: string
    icon: string
    color: string
    borderColor: string
    inputs?: Array<{ label: string; type: string }>
    outputs?: Array<{ label: string; type: string }>
  }
  selected?: boolean
}

export function CustomNode({ data, selected }: CustomNodeProps) {
  const getNodeStyle = () => {
    const baseStyle = "rounded-2xl border-2 p-4 min-w-[200px] shadow-md transition-all duration-200"
    const selectedStyle = selected ? "ring-2 ring-indigo-500 ring-offset-2" : ""
    
    switch (data.type) {
      case 'trigger':
        return `${baseStyle} bg-white border-l-4 border-l-purple-500 ${selectedStyle}`
      case 'ai-agent':
        return `${baseStyle} bg-white border-l-4 border-l-indigo-500 ${selectedStyle}`
      case 'condition':
        return `${baseStyle} bg-emerald-50 border-emerald-300 ${selectedStyle}`
      case 'action':
        return `${baseStyle} bg-white border-l-4 border-l-blue-500 ${selectedStyle}`
      case 'delay':
        return `${baseStyle} bg-white border-l-4 border-l-yellow-500 ${selectedStyle}`
      case 'http':
        return `${baseStyle} bg-white border-l-4 border-l-green-500 ${selectedStyle}`
      default:
        return `${baseStyle} bg-white border-gray-300 ${selectedStyle}`
    }
  }

  const getIconStyle = () => {
    switch (data.type) {
      case 'trigger':
        return 'text-purple-600'
      case 'ai-agent':
        return 'text-indigo-600'
      case 'condition':
        return 'text-emerald-600'
      case 'action':
        return 'text-blue-600'
      case 'delay':
        return 'text-yellow-600'
      case 'http':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div className={getNodeStyle()}>
      {/* Input Handles */}
      {data.inputs && data.inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Bottom}
          id={input.label}
          style={{
            bottom: -8,
            left: `${20 + (index * 60)}px`,
            width: 12,
            height: 12,
            background: '#6B7280',
            border: '2px solid white',
          }}
        />
      ))}

      {/* Node Content */}
      <div className="flex items-center space-x-3">
        <div className={`text-2xl ${getIconStyle()}`}>
          {data.icon}
        </div>
        <div className="flex-1">
          <div className="font-medium text-gray-900 text-sm">
            {data.label}
          </div>
        </div>
      </div>

      {/* Output Handles */}
      {data.outputs ? (
        data.outputs.map((output, index) => (
          <Handle
            key={`output-${index}`}
            type="source"
            position={Position.Right}
            id={output.label}
            style={{
              right: -8,
              top: `${20 + (index * 40)}px`,
              width: 12,
              height: 12,
              background: output.type === 'success' ? '#10B981' : '#EF4444',
              border: '2px solid white',
            }}
          />
        ))
      ) : (
        <Handle
          type="source"
          position={Position.Right}
          style={{
            right: -8,
            top: '50%',
            width: 12,
            height: 12,
            background: '#6B7280',
            border: '2px solid white',
          }}
        />
      )}

      {/* Add Connection Button */}
      <Button
        size="sm"
        variant="ghost"
        className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 p-0 bg-white border border-gray-300 hover:bg-gray-50"
      >
        <Plus className="w-3 h-3" />
      </Button>
    </div>
  )
}
