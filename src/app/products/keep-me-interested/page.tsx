import Link from 'next/link'

export const metadata = {
  title: 'Keep Me Interested - Gamified Focus Timers | RavenOps',
  description: 'Productivity app with bomb defusal and ICU patient stabilization themes. Stay focused, beat the clock.'
}

export default function KeepMeInterestedPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-gray-900 to-gray-950 text-white">
      <header className="container mx-auto px-6 py-6">
        <nav className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl">
              R
            </div>
            <span className="text-xl font-bold">RavenOps</span>
          </Link>
          <Link href="/" className="text-sm hover:text-blue-400 transition">← Back to Home</Link>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-500/20 text-blue-400 border border-blue-500/30 px-4 py-1 rounded-full text-sm mb-4">
            In Development
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Keep Me <span className="text-blue-400">Interested</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Focus timers that keep you engaged. Bomb defusal. ICU patient stabilization. Gamified productivity.
          </p>
        </div>

        {/* Themes */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Game Themes</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-900/50 to-orange-900/50 border border-red-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-3">💣 Bomb Defusal</h3>
              <p className="text-gray-300 mb-4">
                Stay focused while the timer ticks down. Complete your focus session before the bomb detonates.
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Arming phase: Set your intent</li>
                <li>• Active defusal: Focus timer running</li>
                <li>• Success/ detonation: Visual feedback</li>
                <li>• Black box history: Track your streaks</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 border border-blue-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-3">🏥 ICU Vitals</h3>
              <p className="text-gray-300 mb-4">
                Stabilize patients with focused work. Each session helps stabilize vitals.
              </p>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Triage: Choose patient priority</li>
                <li>• Critical protocol: Focus active</li>
                <li>• Stabilized/ flatline: Session outcome</li>
                <li>• Patient history: Track saved lives</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Monetization */}
        <section className="max-w-2xl mx-auto mb-16">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">Freemium Model</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Basic Themes</span>
                <span className="text-green-400">Free</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Premium Themes</span>
                <span className="text-blue-400">$2.99/theme</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Theme Pack (All)</span>
                <span className="text-blue-400">$9.99</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Premium Stats</span>
                <span className="text-blue-400">$4.99</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              No subscriptions. No ads. Pay once for themes you want.
            </p>
          </div>
        </section>

        {/* Status */}
        <section className="text-center">
          <p className="text-gray-400 mb-4">
            Keep Me Interested is in active development. Watch the build on the Glyph journey.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/glyph" className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition">
              Follow Progress
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 mt-16">
        <div className="container mx-auto px-6 py-8 text-center text-gray-500">
          <Link href="/" className="hover:text-white transition">← Back to Home</Link>
        </div>
      </footer>
    </div>
  )
}