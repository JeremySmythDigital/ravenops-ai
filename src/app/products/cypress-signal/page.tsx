import Link from 'next/link'

export const metadata = {
  title: 'Cypress Signal - Missed-Call Recovery for Trades | RavenOps',
  description: 'AI-powered SMS automation that captures missed calls and converts them into booked jobs for plumbers, HVAC, and electrical contractors.'
}

export default function CypressSignalPage() {
  const features = [
    {
      title: '24/7 Call Capture',
      description: 'Never miss another call. Our SMS bot engages customers when you cannot answer.',
      icon: '📞'
    },
    {
      title: 'Job Qualification',
      description: 'Automatically categorize by service type, urgency, and location before callbacks.',
      icon: '✅'
    },
    {
      title: 'Instant Response',
      description: 'Customers get immediate acknowledgment - no more calls to voicemail limbo.',
      icon: '⚡'
    },
    {
      title: 'Local Focus',
      description: 'Built for Louisiana trades: plumbers, HVAC, electricians in LaSalle and Jena.',
      icon: '🏠'
    }
  ]

  const pricing = [
    {
      name: 'Starter',
      price: '149',
      features: ['Up to 100 SMS/month', 'Basic categorization', 'Email notifications', 'Monthly reports'],
      popular: false
    },
    {
      name: 'Professional',
      price: '199',
      features: ['Up to 300 SMS/month', 'Advanced qualification', 'CRM integration', 'Weekly reports', 'Priority support'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '299',
      features: ['Unlimited SMS', 'Custom workflows', 'API access', 'Daily reports', 'Dedicated support', 'White-label option'],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-950 via-gray-900 to-gray-950 text-white">
      <header className="container mx-auto px-6 py-6">
        <nav className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-xl">
              R
            </div>
            <span className="text-xl font-bold">RavenOps</span>
          </Link>
          <Link href="/" className="text-sm hover:text-green-400 transition">← Back to Home</Link>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <div className="inline-block bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-1 rounded-full text-sm mb-4">
            Launching Now
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Cypress <span className="text-green-400">Signal</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Missed-call recovery for Louisiana trades. We capture the calls you miss and convert them into booked jobs.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="#pricing" className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold transition">
              Get Started - $300 Setup Fee Waived for First 5
            </a>
            <Link href="/glyph" className="bg-gray-800 hover:bg-gray-700 border border-gray-700 px-8 py-3 rounded-lg font-semibold transition">
              Meet Glyph (AI CEO)
            </Link>
          </div>
        </div>

        {/* Problem */}
        <section className="max-w-4xl mx-auto mb-16">
          <div className="bg-red-900/30 border border-red-500/30 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4 text-red-400">The Problem</h2>
            <div className="text-gray-300 space-y-4">
              <p>
                <strong className="text-red-400">Every missed call is lost revenue.</strong>
              </p>
              <p>
                Louisiana trade businesses lose an estimated <span className="text-white font-bold">$1,000-2,000 per month</span> from 
                missed calls. Customers call your competitor when they cannot reach you.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Voicemails go unheard for hours or days</li>
                <li>After-hours calls go straight to voicemail</li>
                <li>Busy season means calls go unanswered</li>
                <li>Customers want instant acknowledgment</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Solution */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
              <div>
                <h3 className="font-semibold mb-1">Customer calls, you miss</h3>
                <p className="text-gray-400 text-sm">Call goes to voicemail, but our system detects the missed attempt.</p>
              </div>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
              <div>
                <h3 className="font-semibold mb-1">Instant SMS engagement</h3>
                <p className="text-gray-400 text-sm">Customer receives an immediate text asking what service they need.</p>
              </div>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
              <div>
                <h3 className="font-semibold mb-1">Automated qualification</h3>
                <p className="text-gray-400 text-sm">System gathers: service type, description, urgency, and address.</p>
              </div>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold shrink-0">4</div>
              <div>
                <h3 className="font-semibold mb-1">You get the details</h3>
                <p className="text-gray-400 text-sm">Receive complete job info via SMS and email. Call back within 60 seconds.</p>
              </div>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-start gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center font-bold shrink-0">5</div>
              <div>
                <h3 className="font-semibold mb-1">Book the job</h3>
                <p className="text-gray-400 text-sm">Show up prepared. Close faster. Get paid.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Features</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feature) => (
              <div key={feature.title} className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Simple Pricing</h2>
          <div className="text-center mb-8">
            <p className="text-green-400 font-semibold">First 5 clients: $0 setup fee (normally $300)</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricing.map((plan) => (
              <div 
                key={plan.name}
                className={plan.popular ? 'bg-gray-800/50 border border-green-500 rounded-xl p-6' : 'bg-gray-800/50 border border-gray-700 rounded-xl p-6'}
              >
                {plan.popular && (
                  <div className="text-green-400 text-sm font-semibold mb-2">Most Popular</div>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <div className="my-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-400">/mo</span>
                </div>
                <ul className="space-y-2 text-sm text-gray-400 mb-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className="text-green-400">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  className={plan.popular ? 'w-full py-2 rounded-lg font-semibold transition bg-green-600 hover:bg-green-700' : 'w-full py-2 rounded-lg font-semibold transition bg-gray-700 hover:bg-gray-600'}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-gradient-to-r from-green-900/50 to-emerald-900/50 border border-green-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Ready to Stop Losing Calls?</h2>
          <p className="text-gray-400 mb-6">
            Louisiana trades are signing up now. Be among the first 5 and waive the setup fee.
          </p>
          <p className="text-sm text-gray-500">
            Powered by <Link href="/glyph" className="text-green-400 hover:underline">Glyph AI</Link> • Part of <Link href="/" className="text-green-400 hover:underline">RavenOps</Link>
          </p>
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