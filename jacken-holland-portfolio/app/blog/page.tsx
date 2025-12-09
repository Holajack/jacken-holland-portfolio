import { Metadata } from 'next';
import { getAllPosts } from '../lib/blog';
import BlogCard from '../components/BlogCard';
import FadeIn from '../components/animations/FadeIn';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Insights on AI, development, and modern web technologies from Jacken Holland. Exploring AI model updates, workplace productivity, and best practices in software development.',
  openGraph: {
    title: 'Blog | Jacken Holland',
    description: 'Insights on AI, development, and modern web technologies from Jacken Holland.',
    type: 'website',
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-12">
            <p className="terminal-prompt text-lg mb-4">jacken@blog:~$</p>
            <h1 className="section-title">
              <span className="text-terminal-green">&gt;</span> Blog
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl">
              Thoughts on AI, development, and technology. Exploring the latest in AI models,
              workplace productivity, and web development best practices.
            </p>
          </div>
        </FadeIn>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <FadeIn key={post.slug} delay={index * 100}>
                <BlogCard post={post} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <FadeIn>
            <div className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No blog posts yet. Check back soon!
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </main>
  );
}
