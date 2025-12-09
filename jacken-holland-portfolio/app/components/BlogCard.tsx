import Link from 'next/link';
import { BlogPostMetadata } from '../lib/blog';
import { formatDate } from '../lib/blog';

interface BlogCardProps {
  post: BlogPostMetadata;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="card card-hover h-full flex flex-col">
        <div className="mb-4">
          <div className="terminal-prompt text-sm text-text-muted mb-2">
            {formatDate(post.date)}
          </div>
          <h3 className="text-xl font-bold text-terminal-green mb-3 hover:text-terminal-green-dark transition-colors duration-200">
            {post.title}
          </h3>
          <p className="text-text-secondary leading-relaxed mb-4">
            {post.excerpt}
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between text-sm text-text-muted mb-4">
            <span>{post.readTime}</span>
            <span>by {post.author}</span>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="badge text-xs">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center text-terminal-green font-semibold">
            Read More
            <svg
              className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </div>
        </div>
      </article>
    </Link>
  );
}
