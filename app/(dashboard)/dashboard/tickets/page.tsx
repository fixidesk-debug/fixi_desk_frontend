"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Filter, MoreHorizontal, Ticket, Clock, User, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

const tickets = [
  {
    id: "TICK-001",
    customer: "John Smith",
    email: "john@example.com",
    subject: "Unable to access dashboard",
    status: "Open",
    priority: "High",
    assignee: "Sarah Wilson",
    created: "2024-01-15T10:30:00Z",
    lastMessage: "I've been trying to log in for the past hour but keep getting an error message.",
    tags: ["Login", "Technical"],
    avatar: "JS"
  },
  {
    id: "TICK-002",
    customer: "Emily Rodriguez",
    email: "emily@company.com",
    subject: "Billing inquiry about subscription",
    status: "In Progress",
    priority: "Medium",
    assignee: "Mike Chen",
    created: "2024-01-15T09:15:00Z",
    lastMessage: "Can you clarify the charges on my latest invoice?",
    tags: ["Billing", "Subscription"],
    avatar: "ER"
  },
  {
    id: "TICK-003",
    customer: "David Thompson",
    email: "david@startup.io",
    subject: "Feature request: Dark mode",
    status: "Resolved",
    priority: "Low",
    assignee: "Alex Johnson",
    created: "2024-01-14T16:45:00Z",
    lastMessage: "Thanks for implementing this! It looks great.",
    tags: ["Feature Request", "UI"],
    avatar: "DT"
  },
  {
    id: "TICK-004",
    customer: "Lisa Chen",
    email: "lisa@enterprise.com",
    subject: "Integration setup assistance",
    status: "Open",
    priority: "High",
    assignee: "Sarah Wilson",
    created: "2024-01-14T14:20:00Z",
    lastMessage: "Need help setting up the Slack integration for our team.",
    tags: ["Integration", "Setup"],
    avatar: "LC"
  },
  {
    id: "TICK-005",
    customer: "Robert Kim",
    email: "robert@agency.com",
    subject: "Performance optimization question",
    status: "In Progress",
    priority: "Medium",
    assignee: "Mike Chen",
    created: "2024-01-14T11:10:00Z",
    lastMessage: "Our response times seem slower than usual. Any suggestions?",
    tags: ["Performance", "Optimization"],
    avatar: "RK"
  }
]

export default function TicketsPage() {
  const [selectedFilter, setSelectedFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filters = ["All", "Open", "In Progress", "Resolved", "Closed"]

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Tickets</h1>
          <p className="text-muted-foreground">
            Manage and respond to customer tickets
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Ticket
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>

            {/* Status Filter */}
            <div className="flex gap-2">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>

            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tickets List */}
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <Link href={`/dashboard/tickets/${ticket.id}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-medium">
                        {ticket.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{ticket.customer}</h3>
                          <span className="text-sm text-muted-foreground">#{ticket.id}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{ticket.email}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                          {ticket.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <h4 className="font-medium mb-2">{ticket.subject}</h4>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {ticket.lastMessage}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>Assigned to {ticket.assignee}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{formatDate(ticket.created)}</span>
                        </div>
                      </div>

                      <div className="flex gap-1">
                        {ticket.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <Button variant="outline">
          Load More Tickets
        </Button>
      </div>
    </div>
  )
}
