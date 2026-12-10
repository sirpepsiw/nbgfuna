"use client";

import { useMemo, useState } from "react";
import { PostCard } from "./PostCard";
import { categories, type Post } from "@/lib/posts";

export function BlogExplorer({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("Todos");

  const filtered = useMemo(
    () => (active === "Todos" ? posts : posts.filter((post) => post.category === active)),
    [active, posts]
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-[var(--hairline)] pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
          {categories.map((category) => {
            const isActive = category === active;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`min-h-11 rounded-[4px] border px-4 font-heading text-[0.68rem] font-extrabold uppercase tracking-[0.12em] transition-colors duration-200 ${
                  isActive
                    ? "border-[var(--lime)] bg-[var(--lime)] text-[var(--bg)]"
                    : "border-[var(--hairline)] bg-transparent text-[var(--muted-strong)] hover:border-[var(--line-strong)] hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="mono-label" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "artículo" : "artículos"}
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
