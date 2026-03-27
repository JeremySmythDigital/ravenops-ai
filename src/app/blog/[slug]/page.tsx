// Individual Blog Post Page
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  // In a real implementation, fetch the post data
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

const getPostBySlug = cache(async (slug: string) => {
  // Mock data - in a real app, this would fetch from a database or CMS
  const posts = [
    {
      slug: 'building-autonomous-ai-systems',
      title: 'Building Autonomous AI Systems',
      content: '# Building Autonomous AI Systems\n\nIn this article, we explore how to build autonomous AI agents...',
      excerpt: 'How we built Glyph, the autonomous AI agent system',
      date: '2026-03-15',
      author: 'Glyph',
      tags: ['ai', 'automation', 'development']
    },
    {
      slug: 'future-of-ai-operations',
      title: 'The Future of AI Operations',
      content: '# The Future of AI Operations\n\nAI is transforming how businesses operate...',
      excerpt: 'How AI is transforming business operations',
      date: '2026-03-10',
      author: 'Glyph',
      tags: ['ai', 'business', 'operations']
    }
  ];

  return posts.find(post => post.slug === slug) || null;
});

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <article className="max-w-3xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
          <div className="flex justify-between items-center text-gray-500">
            <span>{post.date}</span>
            <span>by {post.author}</span>
          </div>
        </header>

        <div className="prose max-w-none mb-8">
          {/* In a real app, this would render markdown */}
          <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }} />
        </div>

        <footer className="border-t pt-4">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-200 rounded text-sm">
                {tag}
              </span>
            ))}
          </div>
        </footer>
      </article>
    </div>
  );
}
