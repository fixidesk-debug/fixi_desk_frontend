"use client"

import { useState } from "react"
import { Phone, Play, Pause, PhoneCall, Clock, User, Download, Filter, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const callLogs = [
  {
    id: "CALL-001",
    customer: "John Smith",
    phone: "+1 (555) 123-4567",
    duration: "00:05:32",
    status: "Completed",
    sentiment: "Positive",
    outcome: "Issue Resolved",
    date: "2024-01-15T14:30:00Z",
    recording: "/recordings/call-001.mp3",
    transcript: "Customer called about login issues. AI assistant provided password reset instructions successfully.",
    aiResolution: true
  },
  {
    id: "CALL-002",
    customer: "Emily Rodriguez",
    phone: "+1 (555) 987-6543",
    duration: "00:03:45",
    status: "Completed",
    sentiment: "Neutral",
    outcome: "Transferred to Agent",
    date: "2024-01-15T13:15:00Z",
    recording: "/recordings/call-002.mp3",
    transcript: "Billing inquiry requiring human verification. Transferred to billing department.",
    aiResolution: false
  },
  {
    id: "CALL-003",
    customer: "David Thompson",
    phone: "+1 (555) 456-7890",
    duration: "00:02:18",
    status: "Completed",
    sentiment: "Positive",
    outcome: "Information Provided",
    date: "2024-01-15T12:45:00Z",
    recording: "/recordings/call-003.mp3",
    transcript: "Customer asked about feature availability. AI provided comprehensive feature overview.",
    aiResolution: true
  },
  {
    id: "CALL-004",
    customer: "Lisa Chen",
    phone: "+1 (555) 321-0987",
    duration: "00:07:22",
    status: "In Progress",
    sentiment: "Negative",
    outcome: "Escalated",
    date: "2024-01-15T11:30:00Z",
    recording: null,
    transcript: "Complex technical issue requiring senior support. Currently being handled by technical team.",
    aiResolution: false
  }
]

export default function CallsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("All")

  const filters = ["All", "Completed", "In Progress", "AI Resolved", "Escalated"]

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Positive": return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      case "Neutral": return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      case "Negative": return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      case "In Progress": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
      case "Failed": return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">AI Call Assistant</h1>
          <p className="text-muted-foreground">
            Manage AI-powered phone support and call logs
          </p>
        </div>
        <Button>
          <PhoneCall className="mr-2 h-4 w-4" />
          Configure AI Assistant
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Calls Today</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+12%</span> from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Resolution Rate</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+5%</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Call Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4:32</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-500">+0:15</span> from last week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6/5</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">+0.2</span> from last week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search calls..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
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

      {/* Call Logs */}
      <div className="space-y-4">
        {callLogs.map((call) => (
          <Card key={call.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{call.customer}</h3>
                        <span className="text-sm text-muted-foreground">#{call.id}</span>
                        {call.aiResolution && (
                          <Badge variant="secondary" className="text-xs">
                            AI Resolved
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{call.phone}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(call.status)}>
                        {call.status}
                      </Badge>
                      <Badge className={getSentimentColor(call.sentiment)}>
                        {call.sentiment}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium">Duration</p>
                      <p className="text-sm text-muted-foreground">{call.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Outcome</p>
                      <p className="text-sm text-muted-foreground">{call.outcome}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Date</p>
                      <p className="text-sm text-muted-foreground">{formatDate(call.date)}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">AI Summary</p>
                    <p className="text-sm text-muted-foreground">{call.transcript}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {call.recording ? (
                      <Button variant="outline" size="sm">
                        <Play className="mr-2 h-3 w-3" />
                        Play Recording
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        <Play className="mr-2 h-3 w-3" />
                        No Recording
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-3 w-3" />
                      Download Transcript
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <Button variant="outline">
          Load More Calls
        </Button>
      </div>
    </div>
  )
}
