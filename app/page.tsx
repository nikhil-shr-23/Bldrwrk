import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Zap, Workflow, Shield, Code } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-display text-gray-900">Tranquen</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold font-display text-gray-900 mb-6">
            Build Powerful Workflows with{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Visual Automation
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect your tools, automate repetitive tasks, and streamline your workflows. 
            No coding required, but powerful when you need it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button size="lg" className="px-8 py-4 text-lg">
                Start Building for Free
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          <Card className="text-center">
            <CardHeader>
              <Workflow className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
              <CardTitle className="text-lg">Visual Workflows</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Drag and drop to build complex workflows without writing code
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <Shield className="w-12 h-12 text-cyan-600 mx-auto mb-4" />
            <CardHeader>
              <CardTitle className="text-lg">Secure & Reliable</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Enterprise-grade security with full control over your data
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <Code className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
            <CardHeader>
              <CardTitle className="text-lg">Code When Needed</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Add custom JavaScript for advanced logic and transformations
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center">
            <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <CardHeader>
              <CardTitle className="text-lg">400+ Integrations</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Connect with all your favorite tools and services
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to Automate?</CardTitle>
              <CardDescription className="text-indigo-100">
                Join thousands of teams already using Tranquen to streamline their workflows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/auth/register">
                <Button variant="secondary" size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
                  Get Started Free
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2024 Tranquen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
