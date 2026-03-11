// pages/api/contact.js
export default function handler(req, res) {
  if (req.method === 'POST') {
    // Handle contact form submission
    res.status(200).json({ message: 'Contact form received' })
  } else {
    res.status(405).json({ message: 'Method not allowed' })
  }
}