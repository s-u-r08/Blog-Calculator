import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogs } from "../../../data/blogs";
import ReadingProgress from "../../components/ReadingProgress";
import ShareButton from "../../components/ShareButton";

// SSG Generation support
export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// Generate metadata for SEO per dynamic article
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  
  if (!blog) {
    return {
      title: "Article Not Found | KarnaBlog",
    };
  }

  return {
    title: `${blog.title} | KarnaBlog`,
    description: blog.excerpt,
  };
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  // Get related blogs (excluding current)
  const relatedBlogs = blogs
    .filter((b) => blog.related.includes(b.slug))
    .slice(0, 2);

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 py-12 pb-24 overflow-hidden">
      {/* Scroll indicator */}
      <ReadingProgress />

      {/* Decorative Blob */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-pink/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Navigation & Actions Header */}
        <div className="flex items-center justify-between mb-12">
          <Link
            href="/#latest-blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Articles
          </Link>
          
          <ShareButton />
        </div>

        {/* Article Metadata Details */}
        <article className="space-y-8">
          
          {/* Header text container */}
          <div className="space-y-6">
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20">
              {blog.category}
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {blog.title}
            </h1>

            {/* Author Profile details card */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/5 pb-2">
              <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-brand-purple to-brand-pink flex items-center justify-center font-bold text-white text-base">
                {blog.author[0]}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{blog.author}</p>
                <p className="text-xs text-zinc-400">{blog.authorRole}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-zinc-300">{blog.date}</p>
                <p className="text-[10px] text-zinc-500">{blog.readTime}</p>
              </div>
            </div>
          </div>

          {/* Large Hero Banner Image */}
          <div className="relative h-64 sm:h-96 md:h-[450px] rounded-3xl overflow-hidden shadow-2xl border border-white/5">
            <Image
              src={blog.bannerImage}
              alt={blog.title}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
          </div>

          {/* HTML Rendered Content */}
          <div
            className="prose max-w-none pt-8"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

        </article>

        {/* Separator */}
        <hr className="my-16 border-white/5" />

        {/* Related Blogs section */}
        {relatedBlogs.length > 0 && (
          <section className="space-y-8">
            <h2 className="text-xl font-bold tracking-tight text-white">Related Publications</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {relatedBlogs.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 block group"
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <span className="text-[10px] font-semibold text-brand-purple bg-brand-purple/10 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-medium">
                      {item.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-white group-hover:text-brand-pink transition-colors line-clamp-2 mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-purple group-hover:text-brand-pink transition-colors mt-4 pt-3 border-t border-white/5">
                    Read Article
                    <svg
                      className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
