"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Upload, 
  Search, 
  Filter, 
  Grid, 
  List, 
  MoreVertical, 
  FileText, 
  FileImage,
  FileSpreadsheet,
  Presentation,
  Trash2,
  Download,
  Eye,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useDropzone } from "react-dropzone"

const documents = [
  {
    id: 1,
    name: "HR Policy v2.0.pdf",
    type: "pdf",
    size: "2.4 MB",
    status: "indexed",
    uploadedAt: "2 hours ago",
    pages: 24
  },
  {
    id: 2,
    name: "IT Security Guidelines.docx",
    type: "docx",
    size: "1.2 MB",
    status: "indexed",
    uploadedAt: "1 day ago",
    pages: 18
  },
  {
    id: 3,
    name: "Q4 Financial Report.xlsx",
    type: "xlsx",
    size: "3.8 MB",
    status: "processing",
    uploadedAt: "3 hours ago",
    pages: 12
  },
  {
    id: 4,
    name: "Company Overview.pptx",
    type: "pptx",
    size: "8.5 MB",
    status: "indexed",
    uploadedAt: "2 days ago",
    pages: 45
  },
  {
    id: 5,
    name: "Employee Handbook.pdf",
    type: "pdf",
    size: "4.1 MB",
    status: "failed",
    uploadedAt: "1 day ago",
    pages: 0
  },
  {
    id: 6,
    name: "SOP - Customer Support.pdf",
    type: "pdf",
    size: "1.8 MB",
    status: "indexed",
    uploadedAt: "3 days ago",
    pages: 32
  }
]

const getFileIcon = (type: string) => {
  switch (type) {
    case "pdf":
      return <FileText className="w-8 h-8 text-red-500" />
    case "docx":
      return <FileText className="w-8 h-8 text-blue-500" />
    case "xlsx":
      return <FileSpreadsheet className="w-8 h-8 text-green-500" />
    case "pptx":
      return <Presentation className="w-8 h-8 text-orange-500" />
    default:
      return <FileText className="w-8 h-8 text-gray-500" />
  }
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "indexed":
      return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20"><CheckCircle className="w-3 h-3 mr-1" />Indexed</Badge>
    case "processing":
      return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"><Clock className="w-3 h-3 mr-1" />Processing</Badge>
    case "failed":
      return <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>
    default:
      return <Badge>{status}</Badge>
  }
}

export default function DocumentsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md']
    },
    onDrop: (acceptedFiles) => {
      console.log(acceptedFiles)
    }
  })

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold mb-2">Documents</h1>
          <p className="text-muted-foreground">Manage and organize your knowledge base</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Upload className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </motion.div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className={`border-2 border-dashed transition-colors ${
          isDragActive ? "border-primary bg-primary/5" : "border-border/50 hover:border-primary/50"
        }`}>
          <CardContent className="p-12">
            <div {...getRootProps()} className="text-center cursor-pointer">
              <input {...getInputProps()} />
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {isDragActive ? "Drop your files here" : "Drag & drop files here"}
              </h3>
              <p className="text-muted-foreground mb-4">
                or click to browse from your computer
              </p>
              <p className="text-sm text-muted-foreground">
                Supports PDF, DOCX, XLSX, PPTX, TXT, and Markdown files
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex items-center gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" size="icon">
          <Filter className="w-5 h-5" />
        </Button>
        <div className="flex border border-border rounded-lg">
          <Button
            variant={viewMode === "grid" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setViewMode("grid")}
            className="rounded-r-none"
          >
            <Grid className="w-5 h-5" />
          </Button>
          <Button
            variant={viewMode === "list" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => setViewMode("list")}
            className="rounded-l-none"
          >
            <List className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>

      {/* Documents Grid/List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocuments.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <Card className="border-border/50 hover:border-primary/50 hover:shadow-lg transition-all group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                        {getFileIcon(doc.type)}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="w-5 h-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <h3 className="font-semibold mb-2 truncate">{doc.name}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <span>{doc.size}</span>
                      <span>•</span>
                      <span>{doc.pages} pages</span>
                    </div>
                    <div className="flex items-center justify-between">
                      {getStatusBadge(doc.status)}
                      <span className="text-xs text-muted-foreground">{doc.uploadedAt}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="border-border/50">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {filteredDocuments.map((doc, i) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      {getFileIcon(doc.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{doc.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{doc.size}</span>
                        <span>•</span>
                        <span>{doc.pages} pages</span>
                        <span>•</span>
                        <span>{doc.uploadedAt}</span>
                      </div>
                    </div>
                    {getStatusBadge(doc.status)}
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  )
}
