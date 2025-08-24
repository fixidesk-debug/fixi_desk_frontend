"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send, Paperclip, MoreHorizontal, User, Clock, Tag } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"

interface TicketPageProps {
  params: {
    id: string
  }
}

// Mock ticket data - in real app, fetch from API based on params.id
const ticketData = {
  id: "TICK-001",
  customer: "John Smith",
  email: "john@example.com",
  subject: "Unable to access dashboard",
  status: "Open",
  priority: "High",
  assignee: "Sarah Wilson",
  created: "2024-01-15T10:30:00Z",
  updated: "2024-01-15T11:45:00Z",
  tags: ["Login", "Technical"],
  messages: [
    {
      id: 1,
      sender: "John Smith",
      type: "customer",
      content: "I've been trying to log in for the past hour but keep getting an error message. Can you please help?",
      timestamp: "2024-01-15T10:30:00Z",
      avatar: "JS"
    },
    {
      id: 2,
      sender: "Sarah Wilson",
      type: "agent",
      content: "Hi John! I'm sorry to hear you're having trouble logging in. Can you please tell me what error message you're seeing exactly?",
      timestamp: "2024-01-15T10:32:00Z",
      avatar: "SW"
    },
    {
      id: 3,
      sender: "John Smith",
      type: "customer",
      content: "It says 'Invalid credentials' even though I'm sure I'm using the right password.",
      timestamp: "2024-01-15T10:35:00Z",
      avatar: "JS"
    },
    {
      id: 4,
      sender: "Sarah Wilson",
      type: "agent",
      content: "Let me check your account. I can see there was a password reset required due to a security update. I'm sending you a password reset link now.",
      timestamp: "2024-01-15T11:45:00Z",
      avatar: "SW"
    }
  ]
}

export default function TicketPage({ params }: TicketPageProps) {
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    
    setIsLoading(true)
    // TODO: Implement API call to send message
    setTimeout(() => {
      setIsLoading(false)
      setNewMessage("")
    }, 1000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      case "In Progress": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      case "Resolved": return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      case "Closed": return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      case "Medium": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      case "Low": return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link href="/dashboard/tickets">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{ticketData.subject}</h1>
          <p className="text-muted-foreground">#{ticketData.id}</p>
        </div>
        <Button variant="outline">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Conversation */}
          <Card>
            <CardHeader>
              <CardTitle>Conversation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                {ticketData.messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${
                    message.type === "agent" ? "flex-row-reverse" : ""
                  }`}>
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                      {message.avatar}
                    </div>
                    <div className={`flex-1 max-w-[80%] ${
                      message.type === "agent" ? "text-right" : ""
                    }`}>
                      <div className={`rounded-lg p-3 ${
                        message.type === "agent" 
                          ? "bg-primary text-primary-foreground ml-auto" 
                          : "bg-muted"
                      }`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {message.sender} • {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSendMessage} className="border-t pt-4">
                <div className="space-y-4">
                  <Textarea
                    placeholder="Type your reply..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <div className="flex items-center justify-between">
                    <Button variant="outline" size="sm">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Attach
                    </Button>
                    <Button type="submit" disabled={isLoading || !newMessage.trim()}>
                      <Send className="h-4 w-4 mr-2" />
                      {isLoading ? "Sending..." : "Send Reply"}
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-medium">
                  JS
                </div>
                <div>
                  <p className="font-medium">{ticketData.customer}</p>
                  <p className="text-sm text-muted-foreground">{ticketData.email}</p>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                View Customer Profile
              </Button>
            </CardContent>
          </Card>

          {/* Ticket Details */}
          <Card>
            <CardHeader>
              <CardTitle>Ticket Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className={getStatusColor(ticketData.status)}>
                    {ticketData.status}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Priority</span>
                  <Badge className={getPriorityColor(ticketData.priority)}>
                    {ticketData.priority}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Assignee</span>
                  <span className="text-sm">{ticketData.assignee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Created</span>
                  <span className="text-sm">{formatTime(ticketData.created)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Updated</span>
                  <span className="text-sm">{formatTime(ticketData.updated)}</span>
                </div>
              </div>

              <div className="pt-4 border-t">
                <span className="text-sm text-muted-foreground mb-2 block">Tags</span>
                <div className="flex flex-wrap gap-1">
                  {ticketData.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full">
                Change Status
              </Button>
              <Button variant="outline" className="w-full">
                Assign to Agent
              </Button>
              <Button variant="outline" className="w-full">
                Add Tags
              </Button>
              <Button variant="outline" className="w-full text-destructive">
                Close Ticket
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
