import { Metadata } from 'next';
import Link from 'next/link';
import { getPostBySlug, getPostSlugs, formatDate } from '../../lib/blog';
import FadeIn from '../../components/animations/FadeIn';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPostBySlug(params.slug);

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <article className="container mx-auto max-w-4xl">
        <FadeIn>
          <Link
            href="/blog"
            className="inline-flex items-center text-terminal-green hover:text-terminal-green-dark transition-colors duration-200 mb-8"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Blog
          </Link>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mb-8">
            <div className="terminal-prompt text-sm text-text-muted mb-2">
              jacken@blog:~$ cat {params.slug}.md
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-text-primary mb-4">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-text-muted mb-6">
              <span>{formatDate(post.date)}</span>
              <span>•</span>
              <span>{post.readTime}</span>
              <span>•</span>
              <span>by {post.author}</span>
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="badge">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="border-t border-text-muted/30 pt-8">
            <div
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-12 pt-8 border-t border-text-muted/30">
            <Link
              href="/blog"
              className="btn-secondary"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to All Posts
            </Link>
          </div>
        </FadeIn>
      </article>
    </main>
  );
}
