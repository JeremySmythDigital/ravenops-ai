export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, company, message, interest } = req.body

  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' })
  }

  // Store in Airtable
  const airtableData = {
    records: [{
      fields: {
        Name: name,
        Email: email,
        Company: company || '',
        Message: message || '',
        Interest: interest || 'General Inquiry',
        Source: 'ravenops.ai',
        Status: 'New',
        'Created Date': new Date().toISOString()
      }
    }]
  }

  try {
    const airtableResponse = await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Leads`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.AIRTABLE_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(airtableData)
    })

    if (!airtableResponse.ok) {
      console.error('Airtable error:', await airtableResponse.text())
    }

    // Send notification email via Resend
    const emailData = {
      from: 'contact@ravenops.ai',
      to: 'contact@ravenops.ai',
      reply_to: email,
      subject: `New Lead: ${name}${company ? ` (${company})` : ''}`,
      html: `
        <h2>New Lead from ravenops.ai</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
        <p><strong>Interest:</strong> ${interest || 'General Inquiry'}</p>
        ${message ? `<p><strong>Message:</strong><br/>${message}</p>` : ''}
      `
    }

    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailData)
    })

    // Track in PostHog
    await fetch('https://us.i.posthog.com/capture/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: process.env.POSTHOG_API_KEY,
        event: 'lead_captured',
        properties: {
          distinct_id: email,
          name,
          company,
          interest
        }
      })
    })

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return res.status(500).json({ error: 'Failed to submit form' })
  }
}