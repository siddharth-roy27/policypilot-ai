"use client"

import { motion } from "framer-motion"
import { 
  FileText, 
  Users, 
  MessageSquare, 
  Clock, 
  TrendingUp,
  Calendar
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts"

const dailyQueryData = [
  { name: "Mon", queries: 65, tokens: 12000 },
  { name: "Tue", queries: 89, tokens: 15000 },
  { name: "Wed", queries: 120, tokens: 18000 },
  { name: "Thu", queries: 156, tokens: 22000 },
  { name: "Fri", queries: 148, tokens: 21000 },
  { name: "Sat", queries: 92, tokens: 14000 },
  { name: "Sun", queries: 78, tokens: 11000 }
]

const documentTypeData = [
  { name: "PDF", value: 45, color: "#2563eb" },
  { name: "DOCX", value: 25, color: "#3b82f6" },
  { name: "XLSX", value: 15, color: "#06b6d4" },
  { name: "PPTX", value: 10, color: "#22c55e" },
  { name: "Other", value: 5, color: "#f59e0b" }
]

const latencyData = [
  { name: "Vector Search", value: 120 },
  { name: "LLM Generation", value: 850 },
  { name: "Total Response", value: 970 }
]

const topDocuments = [
  { name: "HR Policy v2.0", queries: 234, avgLatency: "0.8s" },
  { name: "IT Security Guidelines", queries: 189, avgLatency: "0.9s" },
  { name: "Employee Handbook", queries: 156, avgLatency: "1.1s" },
  { name: "SOP - Customer Support", queries: 134, avgLatency: "0.7s" },
  { name: "Company Overview", queries: 98, avgLatency: "1.2s" }
]

const summaryCards = [
  {
    title: "Total Documents",
    value: "247",
    change: "+12%",
    icon: FileText,
    color: "text-blue-500"
  },
  {
    title: "Active Users",
    value: "1,234",
    change: "+24%",
    icon: Users,
    color: "text-green-500"
  },
  {
    title: "Queries Today",
    value: "847",
    change: "+18%",
    icon: MessageSquare,
    color: "text-purple-500"
  },
  {
    title: "Avg Latency",
    value: "970ms",
    change: "-15%",
    icon: Clock,
    color: "text-orange-500"
  }
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-2">Analytics</h1>
        <p className="text-muted-foreground">Track your platform performance and usage metrics</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{card.value}</div>
                <Badge variant={card.change.startsWith('+') ? "default" : "secondary"} className="bg-green-500/10 text-green-500">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {card.change}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Queries Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Daily Queries & Token Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dailyQueryData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                  <XAxis dataKey="name" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }}
                  />
                  <Bar dataKey="queries" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="tokens" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Document Types Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Document Types Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={documentTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {documentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Latency Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Response Latency Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={latencyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
                <XAxis type="number" className="text-muted-foreground" />
                <YAxis dataKey="name" type="category" className="text-muted-foreground" width={120} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                  formatter={(value) => `${value}ms`}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Top Documents Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Top Documents by Queries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDocuments.map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-semibold">
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-muted-foreground">{doc.queries} queries</p>
                    </div>
                  </div>
                  <Badge variant="outline">{doc.avgLatency}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
