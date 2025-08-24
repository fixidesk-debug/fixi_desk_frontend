import Link from "next/link"
import { User, Building, Plug, CreditCard, Shield, Bell, Palette, Globe } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const settingsCategories = [
  {
    title: "Profile",
    description: "Manage your personal information and account details",
    icon: User,
    href: "/dashboard/settings/profile",
    color: "text-blue-500"
  },
  {
    title: "Company",
    description: "Update company information and workspace settings",
    icon: Building,
    href: "/dashboard/settings/company",
    color: "text-green-500"
  },
  {
    title: "Integrations",
    description: "Connect with WhatsApp, Slack, Tiledesk and other services",
    icon: Plug,
    href: "/dashboard/settings/integrations",
    color: "text-purple-500"
  },
  {
    title: "Billing & Subscription",
    description: "Manage your subscription plan and payment methods",
    icon: CreditCard,
    href: "/dashboard/settings/billing",
    color: "text-orange-500"
  }
]

const quickActions = [
  {
    title: "Security Settings",
    description: "Two-factor authentication, password, security logs",
    icon: Shield,
    action: "Configure"
  },
  {
    title: "Notifications",
    description: "Email alerts, push notifications, preferences",
    icon: Bell,
    action: "Manage"
  },
  {
    title: "Appearance",
    description: "Dark mode, themes, dashboard layout",
    icon: Palette,
    action: "Customize"
  },
  {
    title: "API & Webhooks",
    description: "API keys, webhook endpoints, integrations",
    icon: Globe,
    action: "Setup"
  }
]

export default function SettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      {/* Main Settings Categories */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Account & Organization</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {settingsCategories.map((category) => (
            <Link key={category.title} href={category.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-muted ${category.color}`}>
                      <category.icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button variant="outline" size="sm" className="w-full">
                    Manage {category.title}
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => (
            <Card key={action.title} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <action.icon className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-medium text-sm">{action.title}</h3>
                </div>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  {action.description}
                </p>
                <Button variant="outline" size="sm" className="w-full text-xs">
                  {action.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Account Status */}
      <Card>
        <CardHeader>
          <CardTitle>Account Status</CardTitle>
          <CardDescription>
            Overview of your current plan and usage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-medium">Current Plan</p>
              <p className="text-2xl font-bold">Pro</p>
              <p className="text-xs text-muted-foreground">Billed monthly</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Tickets This Month</p>
              <p className="text-2xl font-bold">1,247</p>
              <p className="text-xs text-muted-foreground">of 10,000 limit</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Storage Used</p>
              <p className="text-2xl font-bold">2.4 GB</p>
              <p className="text-xs text-muted-foreground">of 10 GB limit</p>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Tickets Used</span>
              <span>12%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "12%" }} />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Storage Used</span>
              <span>24%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "24%" }} />
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            <Button variant="outline" asChild>
              <Link href="/dashboard/settings/billing">
                Upgrade Plan
              </Link>
            </Button>
            <Button variant="outline">
              View Usage Details
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
