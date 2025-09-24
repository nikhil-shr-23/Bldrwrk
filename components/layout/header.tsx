'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Play, 
  Save, 
  Share2, 
  MoreHorizontal, 
  Star, 
  Clock,
  Tag,
  Bell
} from 'lucide-react'

interface HeaderProps {
  workflowName?: string
  isActive?: boolean
  onToggleActive?: () => void
  onSave?: () => void
  onShare?: () => void
  onRun?: () => void
}

export function Header({ 
  workflowName = "Untitled Workflow", 
  isActive = false, 
  onToggleActive,
  onSave,
  onShare,
  onRun 
}: HeaderProps) {
  const [activeTab, setActiveTab] = useState<'editor' | 'executions'>('editor')

  return (
    <div className="bg-white border-b border-gray-200">
      {/* Top Header */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Workflow name and actions */}
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-gray-900 font-display">
              {workflowName}
            </h1>
            <Button variant="ghost" size="sm" className="h-8 px-3">
              <Tag className="w-4 h-4 mr-1" />
              Add tag
            </Button>
          </div>

          {/* Right side - Controls */}
          <div className="flex items-center space-x-3">
            {/* Active/Inactive toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {isActive ? 'Active' : 'Inactive'}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleActive}
                className={`h-8 px-3 ${
                  isActive 
                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  isActive ? 'bg-emerald-500' : 'bg-gray-400'
                }`} />
                {isActive ? 'Active' : 'Inactive'}
              </Button>
            </div>

            {/* Share button */}
            <Button variant="ghost" size="sm" onClick={onShare}>
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>

            {/* Save status */}
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              Saved
            </div>

            {/* More options */}
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>

            {/* GitHub star */}
            <Button variant="ghost" size="sm" className="text-gray-600">
              <Star className="w-4 h-4 mr-1" />
              51,309
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-8 mt-4">
          <button
            onClick={() => setActiveTab('editor')}
            className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'editor'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setActiveTab('executions')}
            className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'executions'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Executions
          </button>
        </div>
      </div>

      {/* Action Bar */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button onClick={onRun} className="gradient-primary">
              <Play className="w-4 h-4 mr-2" />
              Run Workflow
            </Button>
            <Button variant="outline" onClick={onSave}>
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Bell className="w-4 h-4" />
            <span>Auto-save enabled</span>
          </div>
        </div>
      </div>
    </div>
  )
}
