import Link from "next/link";
import type { Post } from "@/lib/posts";

type PostCardProps = {
  post: Post;
  className?: string;
};

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PostCard({ post, className = "" }: PostCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`card card-hover group flex h-full flex-col overflow-hidden ${className}`}
    >
      <div className="cover-art aspect-[16/10] w-full" data-variant={post.cover}>
        <span className="absolute left-4 top-4 z-10 chip">{post.category}</span>
        <span className="cover-mark">
          <span>{post.category}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="mono-label">{post.displayDate}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--lime)]" aria-hidden="true" />
          <span className="mono-label inline-flex items-center gap-1.5">
            <ClockIcon />
            {post.readingTime}
          </span>
        </div>

        <h3 className="mt-4 font-heading text-lg font-extrabold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-[var(--lime)]">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--muted)]">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="mono-label">{post.author}</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-[var(--lime)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path
              d="M7 17L17 7M17 7H9M17 7V15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
