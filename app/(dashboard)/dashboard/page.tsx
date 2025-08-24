import { 
  MessageSquare, 
  Users, 
  Clock, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Ticket,
  Phone
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const stats = [
  {
    title: "Total Tickets",
    value: "2,847",
    change: "+12.5%",
    changeType: "positive" as const,
    icon: Ticket,
    description: "Open tickets this month"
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

const recentTickets = [
  {
    id: "TICK-001",
    customer: "John Smith",
    subject: "Account Setup Issue",
    status: "Open",
    priority: "High",
    time: "2 min ago",
    avatar: "JS"
  },
  {
    id: "TICK-002",
    customer: "Sarah Johnson",
    subject: "Billing Question",
    status: "In Progress",
    priority: "Medium",
    time: "15 min ago",
    avatar: "SJ"
  },
  {
    id: "TICK-003",
    customer: "Mike Chen",
    subject: "Feature Request",
    status: "Resolved",
    priority: "Low",
    time: "1 hour ago",
    avatar: "MC"
  },
  {
    id: "TICK-004",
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
        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Tickets</CardTitle>
            <CardDescription>
              Latest customer tickets requiring attention
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
                      {ticket.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{ticket.customer}</p>
                      <p className="text-xs text-muted-foreground">{ticket.subject}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ticket.status === "Open" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" :
                        ticket.status === "In Progress" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                        "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      }`}>
                        {ticket.status}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ticket.priority === "High" ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" :
                        ticket.priority === "Medium" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                        "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      }`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{ticket.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Tickets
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
              <Ticket className="mr-2 h-4 w-4" />
              Create New Ticket
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Phone className="mr-2 h-4 w-4" />
              Start AI Call Assistant
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              Launch Chat Widget
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Analytics Report
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
