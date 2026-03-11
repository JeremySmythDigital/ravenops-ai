// pages/index.jsx
import React from 'react'

export default function Home() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Raven Ops</h1>
        <p style={{ fontSize: '1.5rem', color: '#666' }}>AI-Powered Business Operations</p>
      </header>
      
      <section style={{ marginBottom: '4rem' }}>
        <h2>Our Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h3>AI Consulting</h3>
            <p>Strategic guidance for AI adoption in your business.</p>
          </div>
          <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h3>Process Automation</h3>
            <p>Automate repetitive tasks with intelligent workflows.</p>
          </div>
          <div style={{ padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <h3>Custom Solutions</h3>
            <p>Tailored AI solutions for your specific needs.</p>
          </div>
        </div>
      </section>
      
      <section style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Ready to Get Started?</h2>
        <p>Contact us at hello@ravenops.ai</p>
      </section>
      
      <footer style={{ marginTop: '4rem', textAlign: 'center', color: '#999' }}>
        <p>© 2024 Raven Ops. All rights reserved.</p>
      </footer>
    </div>
  )
}