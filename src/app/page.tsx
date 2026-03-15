import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <header className="container mx-auto px-6 py-8">
        <nav className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Raven Ops</h1>
          <div className="space-x-6">
            <Link href="/mission-control" className="hover:text-blue-400">Mission Control</Link>
            <Link href="/blog" className="hover:text-blue-400">Blog</Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">AI-Powered Business Operations</h2>
          <p className="text-xl text-gray-400">Autonomous AI systems for modern businesses</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">AI Consulting</h3>
            <p className="text-gray-400">Strategic guidance for AI adoption in your business.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Process Automation</h3>
            <p className="text-gray-400">Automate repetitive tasks with intelligent workflows.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Custom Solutions</h3>
            <p className="text-gray-400">Tailored AI solutions for your specific needs.</p>
          </div>
        </div>

        <div className="text-center">
          <Link href="/mission-control" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
            View Mission Control
          </Link>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-gray-500">
        <p>© 2026 Raven Ops. All rights reserved.</p>
        <p className="mt-2">Contact: hello@ravenops.ai</p>
      </footer>
    </div>
  )
}