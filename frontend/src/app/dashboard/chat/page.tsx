"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Send, 
  Plus, 
  MoreVertical, 
  Copy, 
  RefreshCw, 
  StopCircle,
  Paperclip,
  Sparkles,
  User,
  Bot,
  FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const conversations = [
  { id: 1, title: "HR Policy Questions", lastMessage: "What is the PTO policy?", time: "2h ago" },
  { id: 2, title: "IT Security Guidelines", lastMessage: "Password requirements", time: "1d ago" },
  { id: 3, title: "Leave Policy Summary", lastMessage: "How many sick days?", time: "3d ago" },
  { id: 4, title: "Onboarding Process", lastMessage: "New employee checklist", time: "1w ago" },
]

const suggestedPrompts = [
  "Summarize the HR policy document",
  "What are the password requirements?",
  "How do I request time off?",
  "What is the company's remote work policy?"
]

export default function ChatPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "user" as const,
      content: "What is the company's PTO policy?"
    },
    {
      id: 2,
      role: "assistant" as const,
      content: "Based on the HR Policy document, here's the PTO policy:\n\n**Accrual Rate:**\n- 0-2 years: 10 days per year\n- 2-5 years: 15 days per year\n- 5+ years: 20 days per year\n\n**Usage:**\n- PTO must be requested at least 2 weeks in advance\n- Manager approval required for requests over 5 consecutive days\n- Up to 5 unused days can roll over to the next year\n\n**Sources:**\n- HR Policy v2.0, Section 4.2 (Page 12)\n- Employee Handbook, Chapter 3 (Page 24)"
    }
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const newMessage = {
      id: messages.length + 1,
      role: "user" as const,
      content: input
    }

    setMessages([...messages, newMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      setIsTyping(false)
      const aiResponse = {
        id: messages.length + 2,
        role: "assistant" as const,
        content: "I'm searching through your documents to find the answer..."
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1500)
  }

  const handleSuggestedPrompt = (prompt: string) => {
    setInput(prompt)
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Conversations Sidebar */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="w-80 flex-shrink-0"
      >
        <Card className="h-full border-border/50">
          <div className="p-4 border-b border-border">
            <Button className="w-full justify-start" variant="default">
              <Plus className="mr-2 h-4 w-4" />
              New Chat
            </Button>
          </div>
          <ScrollArea className="flex-1 h-[calc(100%-73px)]">
            <div className="p-2 space-y-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  className="w-full text-left p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <p className="font-medium text-sm mb-1">{conv.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                  <p className="text-xs text-muted-foreground mt-1">{conv.time}</p>
                </button>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </motion.div>

      {/* Chat Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1 flex flex-col"
      >
        <Card className="flex-1 flex flex-col border-border/50">
          {/* Messages */}
          <ScrollArea className="flex-1 p-6">
            <div ref={scrollRef} className="space-y-6">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    </Avatar>
                  )}
                  <div className={`max-w-2xl ${message.role === "user" ? "order-2" : "order-1"}`}>
                    <div className={`p-4 rounded-2xl ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}>
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
                    </div>
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mt-2">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <RefreshCw className="w-4 h-4" />
                        </Button>
                        <Badge variant="outline" className="text-xs">
                          <FileText className="w-3 h-3 mr-1" />
                          2 sources
                        </Badge>
                      </div>
                    )}
                  </div>
                  {message.role === "user" && (
                    <Avatar className="h-8 w-8 flex-shrink-0 order-1">
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  )}
                </motion.div>
              ))}

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex gap-4"
                  >
                    <Avatar className="h-8 w-8 flex-shrink-0">
                      <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    </Avatar>
                    <div className="bg-muted p-4 rounded-2xl">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-100" />
                        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-200" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-border space-y-4">
            {/* Suggested Prompts */}
            {!input && messages.length <= 2 && (
              <div className="flex flex-wrap gap-2">
                {suggestedPrompts.map((prompt, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestedPrompt(prompt)}
                    className="h-8"
                  >
                    <Sparkles className="w-3 h-3 mr-2" />
                    {prompt}
                  </Button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0">
                <Paperclip className="w-5 h-5" />
              </Button>
              <Input
                placeholder="Ask anything about your documents..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 h-12"
              />
              {isTyping ? (
                <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0">
                  <StopCircle className="w-5 h-5 text-destructive" />
                </Button>
              ) : (
                <Button 
                  size="icon" 
                  className="h-12 w-12 flex-shrink-0 bg-primary hover:bg-primary/90"
                  onClick={handleSend}
                  disabled={!input.trim()}
                >
                  <Send className="w-5 h-5" />
                </Button>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
