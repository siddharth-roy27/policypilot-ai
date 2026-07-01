"use client"

import { motion } from "framer-motion"
import { 
  FileText, 
  MessageSquare, 
  Clock, 
  HardDrive, 
  TrendingUp, 
  ArrowUpRight,
  Plus,
  Upload,
  MessageSquarePlus,
  Search
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const metrics = [
  {
    title: "Documents Uploaded",
    value: "247",
    change: "+12%",
    icon: FileText,
    color: "text-blue-500"
  },
  {
    title: "Questions Asked",
    value: "1,842",
    change: "+24%",
    icon: MessageSquare,
    color: "text-green-500"
  },
  {
    title: "Avg Response Time",
    value: "1.2s",
    change: "-8%",
    icon: Clock,
    color: "text-purple-500"
  },
  {
    title: "Storage Used",
    value: "4.2 GB",
    change: "+5%",
    icon: HardDrive,
    color: "text-orange-500"
  }
]

const recentActivity = [
  {
    action: "Document uploaded",
    item: "HR Policy v2.0.pdf",
    time: "2 minutes ago",
    type: "upload"
  },
  {
    action: "Chat completed",
    item: "Query about leave policy",
    time: "15 minutes ago",
    type: "chat"
  },
  {
    action: "Document indexed",
    item: "IT Security Guidelines.docx",
    time: "1 hour ago",
    type: "index"
  },
  {
    action: "AI Agent used",
    item: "Document summarization",
    time: "2 hours ago",
    type: "agent"
  },
  {
    action: "Document uploaded",
    item: "SOP - Customer Support.pdf",
    time: "3 hours ago",
    type: "upload"
  }
]

const quickActions = [
  {
    title: "Upload Document",
    description: "Add new documents to your knowledge base",
    icon: Upload,
    href: "/dashboard/documents",
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "Start Chat",
    description: "Ask questions about your documents",
    icon: MessageSquarePlus,
    href: "/dashboard/chat",
    color: "bg-green-500/10 text-green-500"
  },
  {
    title: "Search Documents",
    description: "Find specific information quickly",
    icon: Search,
    href: "/dashboard/documents",
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "View Analytics",
    description: "Track your usage and performance",
    icon: TrendingUp,
    href: "/dashboard/analytics",
    color: "bg-orange-500/10 text-orange-500"
  }
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-2">Welcome back, John</h1>
        <p className="text-muted-foreground">Here's what's happening with your knowledge base today.</p>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Card className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <metric.icon className={`w-5 h-5 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{metric.value}</div>
                <div className="flex items-center gap-1 text-sm">
                  <ArrowUpRight className={`w-4 h-4 ${metric.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`} />
                  <span className={metric.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>
                    {metric.change}
                  </span>
                  <span className="text-muted-foreground">from last month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <Link key={i} href={action.href}>
              <Card className="border-border/50 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{action.title}</h3>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === 'upload' ? 'bg-blue-500/10 text-blue-500' :
                    activity.type === 'chat' ? 'bg-green-500/10 text-green-500' :
                    activity.type === 'index' ? 'bg-purple-500/10 text-purple-500' :
                    'bg-orange-500/10 text-orange-500'
                  }`}>
                    {activity.type === 'upload' && <Upload className="w-5 h-5" />}
                    {activity.type === 'chat' && <MessageSquare className="w-5 h-5" />}
                    {activity.type === 'index' && <FileText className="w-5 h-5" />}
                    {activity.type === 'agent' && <Search className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground truncate">{activity.item}</p>
                  </div>
                  <div className="text-sm text-muted-foreground whitespace-nowrap">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Ready to unlock more features?</h3>
                <p className="text-muted-foreground">
                  Upgrade to Professional plan to get unlimited documents, advanced analytics, and priority support.
                </p>
              </div>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Upgrade Now
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
