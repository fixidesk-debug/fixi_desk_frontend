export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">FixiDesk</h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-Powered Helpdesk Automation Platform
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Conversations</h3>
              <p className="text-sm text-gray-600">AI-powered chat & inbox</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Campaigns</h3>
              <p className="text-sm text-gray-600">Customer engagement automation</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">CRM</h3>
              <p className="text-sm text-gray-600">Customer profiles & history</p>
            </div>
            <div className="p-6 border rounded-lg">
              <h3 className="font-semibold mb-2">Analytics</h3>
              <p className="text-sm text-gray-600">Real-time reports & KPIs</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
