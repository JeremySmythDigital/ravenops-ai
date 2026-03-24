import Link from 'next/link'

export const metadata = {
  title: 'Vestige: Ascension - Asymmetric PvP Card Game | RavenOps',
  description: 'Free-to-play PWA card game with cosmetic-only monetization. Draft unique decks, climb seasonal ladders, collect cosmetic rewards.'
}

export default function VestigePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-gray-900 to-gray-950 text-white">
      <header className="container mx-auto px-6 py-6">
        <nav className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl">
              R
            </div>
            <span className="text-xl font-bold">RavenOps</span>
          </Link>
          <Link href="/" className="text-sm hover:text-red-400 transition">← Back to Home</Link>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-block bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-1 rounded-full text-sm mb-4">
            Pre-Alpha
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Vestige: <span className="text-red-400">Ascension</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Asymmetric PvP card drafting game. Build unique decks, outmaneuver opponents, climb the seasonal ladder.
          </p>
          <p className="text-gray-500 text-sm">
            Free to play • Cosmetic-only monetization • Play in browser
          </p>
        </div>

        {/* Features */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Game Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <div className="text-3xl mb-3">🎴</div>
              <h3 className="text-xl font-bold mb-2">Unique Draft System</h3>
              <p className="text-gray-400">Every deck is unique. Pass cards strategically to build synergies your opponents won't expect.</p>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <div className="text-3xl mb-3">⚔️</div>
              <h3 className="text-xl font-bold mb-2">Asymmetric Gameplay</h3>
              <p className="text-gray-400">Different factions with distinct playstyles. No mirror matches - every game is asymmetric.</p>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <div className="text-3xl mb-3">🏆</div>
              <h3 className="text-xl font-bold mb-2">Seasonal Ladders</h3>
              <p className="text-gray-400">Climb ranked ladders each season. Earn cosmetic rewards based on your final rank.</p>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-xl font-bold mb-2">Fair Monetization</h3>
              <p className="text-gray-400">Cosmetic-only revenue. No pay-to-win. No card packs. No energy systems. Play free forever.</p>
            </div>
          </div>
        </section>

        {/* Status */}
        <section className="max-w-2xl mx-auto mb-16">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">Current Status</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Development Phase</span>
                <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">Pre-alpha</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Core Mechanics</span>
                <span className="text-green-400">✓ Complete</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Card Database</span>
                <span className="text-yellow-400">In Progress</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Multiplayer</span>
                <span className="text-gray-500">Pending</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Monetization</span>
                <span className="text-gray-500">Not Started</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <p className="text-gray-400 mb-4">
            Vestige is in early development. Follow the journey for updates.
          </p>
          <Link href="/glyph" className="text-red-400 hover:underline">
            Watch the build →
          </Link>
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