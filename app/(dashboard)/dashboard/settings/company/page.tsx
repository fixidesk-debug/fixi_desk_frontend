"use client"

import { useState } from "react"
import { Building, Globe, Users, Upload, Palette } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export default function CompanySettingsPage() {
  const [whiteLabeling, setWhiteLabeling] = useState(true)
  const [customDomain, setCustomDomain] = useState(true)
  const [brandColor, setBrandColor] = useState("#3b82f6")
  const [secondaryColor, setSecondaryColor] = useState("#64748b")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Company Settings</h1>
        <p className="text-muted-foreground">
          Manage your organization details and workspace configuration
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Company Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Company Information
              </CardTitle>
              <CardDescription>
                Update your company details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input id="companyName" defaultValue="Acme Corporation" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <select id="industry" className="w-full p-2 border rounded-md">
                    <option value="technology">Technology</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="finance">Finance</option>
                    <option value="education">Education</option>
                    <option value="retail">Retail</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companySize">Company Size</Label>
                  <select id="companySize" className="w-full p-2 border rounded-md">
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-1000">201-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" type="url" defaultValue="https://acmecorp.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Company Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Brief description of your company..."
                  defaultValue="We provide innovative technology solutions for modern businesses."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="supportEmail">Support Email</Label>
                  <Input id="supportEmail" type="email" defaultValue="support@acmecorp.com" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address" 
                  placeholder="Company address..."
                  defaultValue="123 Business Street, Suite 100, San Francisco, CA 94107"
                />
              </div>
              
              <Button>Save Company Information</Button>
            </CardContent>
          </Card>

          {/* Workspace Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Workspace Settings
              </CardTitle>
              <CardDescription>
                Configure workspace preferences and team settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="workspaceName">Workspace Name</Label>
                <Input id="workspaceName" defaultValue="Acme Support Team" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="defaultTimezone">Default Timezone</Label>
                <select id="defaultTimezone" className="w-full p-2 border rounded-md">
                  <option value="America/New_York">Eastern Time (UTC-5)</option>
                  <option value="America/Chicago">Central Time (UTC-6)</option>
                  <option value="America/Denver">Mountain Time (UTC-7)</option>
                  <option value="America/Los_Angeles">Pacific Time (UTC-8)</option>
                  <option value="Europe/London">GMT (UTC+0)</option>
                  <option value="Europe/Paris">CET (UTC+1)</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessHours">Business Hours</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startTime" className="text-sm">Start Time</Label>
                    <Input id="startTime" type="time" defaultValue="09:00" />
                  </div>
                  <div>
                    <Label htmlFor="endTime" className="text-sm">End Time</Label>
                    <Input id="endTime" type="time" defaultValue="17:00" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workingDays">Working Days</Label>
                <div className="flex flex-wrap gap-2">
                  {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                    <label key={day} className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        defaultChecked={!["Saturday", "Sunday"].includes(day)}
                        className="rounded"
                      />
                      <span className="text-sm">{day}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button>Save Workspace Settings</Button>
            </CardContent>
          </Card>

          {/* Branding & White-Label */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Branding & White-Label
              </CardTitle>
              <CardDescription>
                Customize the appearance and branding of your helpdesk
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Enable White-Label Branding</Label>
                  <p className="text-sm text-muted-foreground">
                    Remove FixiDesk branding and use your own
                  </p>
                </div>
                <Switch 
                  checked={whiteLabeling}
                  onCheckedChange={setWhiteLabeling}
                />
              </div>

              {whiteLabeling && (
                <div className="space-y-4 border-t pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="primary-color">Primary Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="primary-color"
                          type="color"
                          value={brandColor}
                          onChange={(e) => setBrandColor(e.target.value)}
                          className="w-20 h-10 p-1"
                        />
                        <Input
                          value={brandColor}
                          onChange={(e) => setBrandColor(e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="secondary-color">Secondary Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="secondary-color"
                          type="color"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="w-20 h-10 p-1"
                        />
                        <Input
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customCss">Custom CSS</Label>
                    <Textarea 
                      id="customCss"
                      placeholder="Add custom CSS styles..."
                      className="min-h-[100px] font-mono text-sm"
                    />
                  </div>
                </div>
              )}

              <Button>Save Branding Settings</Button>
            </CardContent>
          </Card>

          {/* Domain Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Domain Settings
              </CardTitle>
              <CardDescription>
                Configure custom domain and subdomain settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Custom Domain</Label>
                  <p className="text-sm text-muted-foreground">
                    Use your own domain for the helpdesk
                  </p>
                </div>
                <Switch 
                  checked={customDomain}
                  onCheckedChange={setCustomDomain}
                />
              </div>

              {customDomain && (
                <div className="space-y-4 border-t pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="domain">Custom Domain</Label>
                    <Input 
                      id="domain" 
                      placeholder="support.yourdomain.com"
                      defaultValue="support.acmecorp.com"
                    />
                    <p className="text-xs text-muted-foreground">
                      Make sure to point your domain's CNAME record to: helpdesk.fixidesk.com
                    </p>
                  </div>

                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-2">DNS Configuration Required:</p>
                    <code className="text-xs bg-background p-2 rounded block">
                      support.acmecorp.com CNAME helpdesk.fixidesk.com
                    </code>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-sm text-green-700 dark:text-green-400">
                      Domain verified and active
                    </span>
                  </div>
                </div>
              )}

              <Button>Save Domain Settings</Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Company Logo */}
          <Card>
            <CardHeader>
              <CardTitle>Company Logo</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="w-24 h-24 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                <Building className="h-12 w-12 text-primary" />
              </div>
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Logo
                </Button>
                <p className="text-xs text-muted-foreground">
                  Recommended: 200x200px, PNG or SVG
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold">8</div>
                <div className="text-sm text-muted-foreground">Active Members</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Admins</span>
                  <span>2</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Agents</span>
                  <span>5</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Viewers</span>
                  <span>1</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Manage Team
              </Button>
            </CardContent>
          </Card>

          {/* Subscription Info */}
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-lg font-bold">Pro Plan</div>
                <div className="text-sm text-muted-foreground">$99/month</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Billing Cycle</span>
                  <span>Monthly</span>
                </div>
                <div className="flex justify-between">
                  <span>Next Billing</span>
                  <span>Feb 15, 2024</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                Manage Billing
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
