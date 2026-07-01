"use client"

import { motion } from "framer-motion"
import { 
  Search, 
  FileText, 
  Sparkles, 
  GitCompare, 
  FileBarChart,
  ArrowRight,
  Zap
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const agents = [
  {
    id: 1,
    name: "Search Documents",
    description: "Intelligently search through your entire document collection to find relevant information",
    icon: Search,
    color: "bg-blue-500/10 text-blue-500",
    borderColor: "border-blue-500/20"
  },
  {
    id: 2,
    name: "Summarize Document",
    description: "Generate comprehensive summaries of long documents with key points and action items",
    icon: FileText,
    color: "bg-green-500/10 text-green-500",
    borderColor: "border-green-500/20"
  },
  {
    id: 3,
    name: "Compare Documents",
    description: "Compare multiple documents side by side to identify similarities and differences",
    icon: GitCompare,
    color: "bg-purple-500/10 text-purple-500",
    borderColor: "border-purple-500/20"
  },
  {
    id: 4,
    name: "Generate Report",
    description: "Create detailed reports by synthesizing information from multiple sources",
    icon: FileBarChart,
    color: "bg-orange-500/10 text-orange-500",
    borderColor: "border-orange-500/20"
  },
  {
    id: 5,
    name: "Q&A Assistant",
    description: "Answer questions about your documents with source citations and explanations",
    icon: Sparkles,
    color: "bg-cyan-500/10 text-cyan-500",
    borderColor: "border-cyan-500/20"
  },
  {
    id: 6,
    name: "Quick Insights",
    description: "Get instant insights and key takeaways from any document in seconds",
    icon: Zap,
    color: "bg-yellow-500/10 text-yellow-500",
    borderColor: "border-yellow-500/20"
  }
]

export default function AgentsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold mb-2">AI Agents</h1>
        <p className="text-muted-foreground">Powerful AI tools to help you work smarter with your documents</p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search AI agents..."
            className="pl-10 h-12"
          />
        </div>
      </motion.div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className={`border ${agent.borderColor} hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group h-full`}>
              <CardContent className="p-6 flex flex-col h-full">
                <div className={`w-14 h-14 rounded-xl ${agent.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <agent.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{agent.description}</p>
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Use Agent
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Info Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">How AI Agents Work</h3>
                <p className="text-muted-foreground max-w-2xl">
                  Our AI agents use advanced language models and your document knowledge base to perform complex tasks. 
                  They can reason, search, compare, and synthesize information to help you work more efficiently.
                </p>
              </div>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
