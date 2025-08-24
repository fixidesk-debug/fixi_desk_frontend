import { 
  MessageSquare, 
  Users, 
  Clock, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const stats = [
  {
    title: "Total Conversations",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: MessageSquare,
    description: "Active conversations this month"
  },
  {
    title: "Response Time",
    value: "2.3s",
    change: "-18.2%",
    changeType: "positive" as const,
    icon: Clock,
    description: "Average first response time"
  },
  {
    title: "Customer Satisfaction",
    value: "4.8/5",
    change: "+5.7%",
    changeType: "positive" as const,
    icon: TrendingUp,
    description: "Based on 1,247 ratings"
  },
  {
    title: "Active Customers",
    value: "1,429",
    change: "+8.3%",
    changeType: "positive" as const,
    icon: Users,
    description: "Customers served this month"
  }
]

const recentConversations = [
  {
    id: "1",
    customer: "John Smith",
    subject: "Account Setup Issue",
    status: "Open",
    priority: "High",
    time: "2 min ago",
    avatar: "JS"
  },
  {
    id: "2",
    customer: "Sarah Johnson",
    subject: "Billing Question",
    status: "In Progress",
    priority: "Medium",
    time: "15 min ago",
    avatar: "SJ"
  },
  {
    id: "3",
    customer: "Mike Chen",
    subject: "Feature Request",
    status: "Resolved",
    priority: "Low",
    time: "1 hour ago",
    avatar: "MC"
  },
  {
    id: "4",
    customer: "Emily Davis",
    subject: "Integration Help",
    status: "Open",
    priority: "High",
    time: "2 hours ago",
    avatar: "ED"
  }
]

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your helpdesk.
          </p>
        </div>
        <Button>
          View Reports
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                  {stat.changeType === "positive" ? (
                    <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="mr-1 h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.changeType === "positive" ? "text-green-500" : "text-red-500"}>
                    {stat.change}
                  </span>
                  <span className="ml-1">from last month</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Conversations */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Conversations</CardTitle>
            <CardDescription>
              Latest customer interactions requiring attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentConversations.map((conversation) => (
                <div key={conversation.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                      {conversation.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{conversation.customer}</p>
                      <p className="text-xs text-muted-foreground">{conversation.subject}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        conversation.status === "Open" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" :
                        conversation.status === "In Progress" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                        "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      }`}>
                        {conversation.status}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        conversation.priority === "High" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" :
                        conversation.priority === "Medium" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                        "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      }`}>
                        {conversation.priority}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{conversation.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Conversations
            </Button>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks and shortcuts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              Start New Conversation
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Add New Customer
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Clock className="mr-2 h-4 w-4" />
              View Performance Metrics
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
