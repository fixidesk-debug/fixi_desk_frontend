"use client"

import { useState } from "react"
import { Search, Filter, Plus, MoreHorizontal, Mail, Phone, Calendar, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const customers = [
  {
    id: "CUST-001",
    name: "John Smith",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    company: "Tech Corp",
    location: "San Francisco, CA",
    joinDate: "2024-01-15",
    totalConversations: 12,
    status: "Active",
    avatar: "JS",
    lastActivity: "2 hours ago"
  },
  {
    id: "CUST-002",
    name: "Emily Rodriguez",
    email: "emily@company.com",
    phone: "+1 (555) 987-6543",
    company: "Design Studio",
    location: "New York, NY",
    joinDate: "2024-01-10",
    totalConversations: 8,
    status: "Active",
    avatar: "ER",
    lastActivity: "1 day ago"
  },
  {
    id: "CUST-003",
    name: "David Thompson",
    email: "david@startup.io",
    phone: "+1 (555) 456-7890",
    company: "StartupXYZ",
    location: "Austin, TX",
    joinDate: "2024-01-08",
    totalConversations: 15,
    status: "Active",
    avatar: "DT",
    lastActivity: "3 hours ago"
  },
  {
    id: "CUST-004",
    name: "Lisa Chen",
    email: "lisa@enterprise.com",
    phone: "+1 (555) 321-0987",
    company: "Enterprise Solutions",
    location: "Seattle, WA",
    joinDate: "2023-12-20",
    totalConversations: 23,
    status: "Premium",
    avatar: "LC",
    lastActivity: "30 minutes ago"
  },
  {
    id: "CUST-005",
    name: "Robert Kim",
    email: "robert@agency.com",
    phone: "+1 (555) 654-3210",
    company: "Digital Agency",
    location: "Los Angeles, CA",
    joinDate: "2023-11-15",
    totalConversations: 7,
    status: "Inactive",
    avatar: "RK",
    lastActivity: "2 weeks ago"
  }
]

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("All")

  const filters = ["All", "Active", "Premium", "Inactive"]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
      case "Premium": return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      case "Inactive": return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    })
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Customers</h1>
          <p className="text-muted-foreground">
            Manage your customer relationships and profiles
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Customer
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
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

      {/* Customers Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {customers.map((customer) => (
          <Card key={customer.id} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-medium text-lg">
                    {customer.avatar}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{customer.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {customer.company}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Information */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-3 w-3" />
                  <span className="truncate">{customer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-3 w-3" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span>{customer.location}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                <div>
                  <p className="text-sm font-medium">{customer.totalConversations}</p>
                  <p className="text-xs text-muted-foreground">Conversations</p>
                </div>
                <div>
                  <p className="text-sm font-medium">{customer.lastActivity}</p>
                  <p className="text-xs text-muted-foreground">Last Activity</p>
                </div>
              </div>

              {/* Join Date */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
                <Calendar className="h-3 w-3" />
                <span>Customer since {formatDate(customer.joinDate)}</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1">
                  View Profile
                </Button>
                <Button size="sm" className="flex-1">
                  Start Chat
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8">
        <Button variant="outline">
          Load More Customers
        </Button>
      </div>
    </div>
  )
}
