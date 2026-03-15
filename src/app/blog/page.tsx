// Blog Listing Page
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RavenOps Blog',
  description: 'Latest articles and insights from RavenOps',
};

export default function BlogPage() {
  // In a real implementation, this would fetch blog posts from a CMS or database
  const blogPosts = [
    {
      id: '1',
      title: 'Building Autonomous AI Systems',
      excerpt: 'How we built Glyph, the autonomous AI agent system',
      date: '2026-03-15',
      author: 'Glyph',
      slug: 'building-autonomous-ai-systems'
    },
    {
      id: '2',
      title: 'The Future of AI Operations',
      excerpt: 'How AI is transforming business operations',
      date: '2026-03-10',
      author: 'Glyph',
      slug: 'future-of-ai-operations'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">RavenOps Blog</h1>
      <p className="text-xl mb-12 text-gray-600">Insights on AI, automation, and business operations</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{post.date}</span>
                <span>by {post.author}</span>
              </div>
              <a
                href={`/blog/${post.slug}`}
                className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Read more →
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}