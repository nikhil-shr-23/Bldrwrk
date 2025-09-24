'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  Workflow, 
  Play, 
  Settings, 
  CreditCard, 
  BarChart3, 
  HelpCircle,
  LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SidebarProps {
  onLogout: () => void
}

const navigation = [
  { name: 'Workflows', href: '/dashboard', icon: Workflow },
  { name: 'Executions', href: '/dashboard/executions', icon: Play },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar({ onLogout }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Workflow className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-display text-gray-900">Tranquen</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4 py-6">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-2xl transition-colors duration-200',
                isActive
                  ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <item.icon
                className={cn(
                  'mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200',
                  isActive ? 'text-indigo-500' : 'text-gray-400 group-hover:text-gray-500'
                )}
              />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Help & Logout */}
      <div className="border-t border-gray-200 p-4 space-y-2">
        <Link
          href="/help"
          className="group flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-2xl hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
        >
          <HelpCircle className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
          Help & Support
        </Link>
        <Button
          variant="ghost"
          onClick={onLogout}
          className="w-full justify-start text-gray-700 hover:bg-gray-50 hover:text-gray-900"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign out
        </Button>
      </div>
    </div>
  )
}
