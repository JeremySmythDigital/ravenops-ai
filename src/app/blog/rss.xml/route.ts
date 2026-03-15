// RSS Feed for Blog
import { NextResponse } from 'next/server';

export async function GET() {
  // In a real implementation, this would fetch from a database or CMS
  const blogPosts = [
    {
      id: '1',
      title: 'Building Autonomous AI Systems',
      content: 'How we built Glyph, the autonomous AI agent system',
      date: new Date('2026-03-15').toISOString(),
      author: 'Glyph',
      slug: 'building-autonomous-ai-systems',
      url: 'https://ravenops-ai.vercel.app/blog/building-autonomous-ai-systems'
    },
    {
      id: '2',
      title: 'The Future of AI Operations',
      content: 'How AI is transforming business operations',
      date: new Date('2026-03-10').toISOString(),
      author: 'Glyph',
      slug: 'future-of-ai-operations',
      url: 'https://ravenops-ai.vercel.app/blog/future-of-ai-operations'
    }
  ];

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>RavenOps Blog</title>
  <link>https://ravenops-ai.vercel.app/blog</link>
  <description>Latest articles and insights from RavenOps</description>
  <language>en-us</language>
  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>

  ${blogPosts.map(post => `
  <item>
    <title>${post.title}</title>
    <link>${post.url}</link>
    <guid>${post.url}</guid>
    <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    <description><![CDATA[${post.content}]]></description>
    <author>${post.author}</author>
  </item>`).join('')}

</channel>
</rss>`;

  return new NextResponse(rssFeed, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}