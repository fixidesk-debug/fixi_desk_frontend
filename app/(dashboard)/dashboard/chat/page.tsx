"use client"

import { useState } from "react"
import { MessageSquare, Settings, Eye, Code, Download, Play, Pause } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ChatPage() {
  const [isWidgetEnabled, setIsWidgetEnabled] = useState(true)
  const [widgetPosition, setWidgetPosition] = useState("bottom-right")
  const [welcomeMessage, setWelcomeMessage] = useState("Hi! How can I help you today?")
  const [brandColor, setBrandColor] = useState("#3b82f6")

  const mockConversations = [
    {
      id: 1,
      customer: "Anonymous User",
      status: "Active",
      messages: 3,
      duration: "2m",
      lastMessage: "Can you help me with my order?"
    },
    {
      id: 2,
      customer: "John Smith",
      status: "Resolved",
      messages: 8,
      duration: "15m",
      lastMessage: "Thank you for your help!"
    },
    {
      id: 3,
      customer: "Sarah Wilson",
      status: "Waiting",
      messages: 1,
      duration: "30s",
      lastMessage: "I need support with billing"
    }
  ]

  const embedCode = `<!-- FixiDesk Chat Widget -->
<script>
  (function() {
    var script = document.createElement('script');
    script.src = 'https://widget.fixidesk.com/chat.js';
    script.async = true;
    script.onload = function() {
      FixiDesk.init({
        apiKey: 'your-api-key',
        position: '${widgetPosition}',
        brandColor: '${brandColor}',
        welcomeMessage: '${welcomeMessage}'
      });
    };
    document.head.appendChild(script);
  })();
</script>`

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Chat Widget</h1>
          <p className="text-muted-foreground">
            Configure and preview your website chat widget
          </p>
        </div>
        <Button>
          <Settings className="mr-2 h-4 w-4" />
          Advanced Settings
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Configuration */}
        <div className="space-y-6">
          {/* Widget Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Widget Configuration</CardTitle>
              <CardDescription>
                Customize your chat widget appearance and behavior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Enable Widget</Label>
                  <p className="text-sm text-muted-foreground">
                    Show chat widget on your website
                  </p>
                </div>
                <Switch 
                  checked={isWidgetEnabled}
                  onCheckedChange={setIsWidgetEnabled}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="position">Widget Position</Label>
                <select 
                  id="position"
                  value={widgetPosition}
                  onChange={(e) => setWidgetPosition(e.target.value)}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="bottom-right">Bottom Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="top-right">Top Right</option>
                  <option value="top-left">Top Left</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand-color">Brand Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="brand-color"
                    type="color"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="w-20 h-10 p-1"
                  />
                  <Input
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    placeholder="#3b82f6"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="welcome-message">Welcome Message</Label>
                <Textarea
                  id="welcome-message"
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  placeholder="Enter welcome message..."
                  className="min-h-[80px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Embed Code */}
          <Card>
            <CardHeader>
              <CardTitle>Installation Code</CardTitle>
              <CardDescription>
                Copy this code to your website to install the chat widget
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
                    <code>{embedCode}</code>
                  </pre>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => navigator.clipboard.writeText(embedCode)}
                  >
                    Copy
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Code className="mr-2 h-4 w-4" />
                    Documentation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Conversations */}
          <Card>
            <CardHeader>
              <CardTitle>Active Conversations</CardTitle>
              <CardDescription>
                Real-time chat conversations from your widget
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockConversations.map((conversation) => (
                  <div key={conversation.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{conversation.customer}</p>
                        <p className="text-xs text-muted-foreground">{conversation.lastMessage}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          conversation.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" :
                          conversation.status === "Waiting" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" :
                          "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300"
                        }`}>
                          {conversation.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {conversation.messages} messages • {conversation.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Conversations
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
              <CardDescription>
                See how your chat widget will appear on your website
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-800 dark:to-slate-900 rounded-lg h-[400px] overflow-hidden">
                {/* Mock Website Content */}
                <div className="p-6">
                  <div className="h-8 bg-white/50 dark:bg-black/20 rounded mb-4"></div>
                  <div className="h-4 bg-white/30 dark:bg-black/10 rounded mb-2"></div>
                  <div className="h-4 bg-white/30 dark:bg-black/10 rounded mb-2 w-3/4"></div>
                  <div className="h-4 bg-white/30 dark:bg-black/10 rounded mb-4 w-1/2"></div>
                  
                  <div className="h-32 bg-white/30 dark:bg-black/10 rounded mb-4"></div>
                  
                  <div className="h-4 bg-white/30 dark:bg-black/10 rounded mb-2"></div>
                  <div className="h-4 bg-white/30 dark:bg-black/10 rounded mb-2 w-2/3"></div>
                </div>

                {/* Chat Widget */}
                {isWidgetEnabled && (
                  <div className={`absolute ${
                    widgetPosition === "bottom-right" ? "bottom-6 right-6" :
                    widgetPosition === "bottom-left" ? "bottom-6 left-6" :
                    widgetPosition === "top-right" ? "top-6 right-6" :
                    "top-6 left-6"
                  }`}>
                    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg w-80 max-h-96 overflow-hidden">
                      {/* Widget Header */}
                      <div 
                        className="p-4 text-white text-sm font-medium"
                        style={{ backgroundColor: brandColor }}
                      >
                        <div className="flex items-center justify-between">
                          <span>FixiDesk Support</span>
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                            <span className="text-xs">Online</span>
                          </div>
                        </div>
                      </div>

                      {/* Widget Content */}
                      <div className="p-4 space-y-3">
                        <div className="flex gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex-shrink-0"></div>
                          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 text-sm">
                            {welcomeMessage}
                          </div>
                        </div>
                        
                        <div className="flex gap-2 justify-end">
                          <div className="bg-blue-500 text-white rounded-lg p-2 text-sm max-w-[80%]">
                            Hello, I need help with my account
                          </div>
                          <div className="w-6 h-6 rounded-full bg-blue-500 flex-shrink-0"></div>
                        </div>

                        <div className="flex gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 flex-shrink-0"></div>
                          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-2 text-sm">
                            I'd be happy to help! Can you tell me more about the issue?
                          </div>
                        </div>
                      </div>

                      {/* Widget Input */}
                      <div className="border-t p-3">
                        <div className="flex gap-2">
                          <Input placeholder="Type your message..." className="flex-1 text-sm" />
                          <Button size="sm" style={{ backgroundColor: brandColor }}>
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Widget Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Widget Analytics</CardTitle>
              <CardDescription>
                Performance metrics for your chat widget
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold">342</div>
                    <div className="text-sm text-muted-foreground">Total Chats</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold">89%</div>
                    <div className="text-sm text-muted-foreground">Response Rate</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold">2:34</div>
                    <div className="text-sm text-muted-foreground">Avg Response</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="text-2xl font-bold">4.7/5</div>
                    <div className="text-sm text-muted-foreground">Satisfaction</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
