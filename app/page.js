"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "../data/blogs";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories for filtering
  const categories = useMemo(() => {
    const list = new Set(blogs.map((b) => b.category));
    return ["All", ...Array.from(list)];
  }, []);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "All" || blog.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Featured blog (take the first blog in the array as featured)
  const featuredBlog = blogs[0];

  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 overflow-hidden pb-20">
      {/* Dynamic Animated Blobs Background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-purple/10 blur-[120px] animate-blob-float" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-pink/10 blur-[150px] animate-blob-float" style={{ animationDelay: "-5s" }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[450px] h-[450px] rounded-full bg-brand-cyan/10 blur-[130px] animate-blob-float" style={{ animationDelay: "-10s" }} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Hero Section */}
        <section className="py-20 md:py-28 text-center flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-cyan bg-brand-cyan/10 border border-brand-cyan/20 mb-6 animate-pulse">
            Welcome to KarnaBlog
          </span>
          <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Insights, Tutorials & Trends for{" "}
            <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-cyan bg-clip-text text-transparent">
              Modern Developers
            </span>
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed mb-10">
            Dive deep into Next.js architecture, Tailwind CSS updates, React core behaviors, and frontend systems design. Pre-rendered for instant loading.
          </p>

          {/* Search bar inside Hero */}
          <div className="w-full max-w-xl relative flex items-center group">
            <svg
              className="absolute left-4 w-5 h-5 text-zinc-500 group-focus-within:text-brand-purple transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search articles, categories, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-zinc-900/60 border border-white/5 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-purple/70 focus:ring-1 focus:ring-brand-purple/30 backdrop-blur-md shadow-2xl transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        {/* About Section Tagging Target */}
        <section id="about" className="py-8 scroll-mt-24 mb-10">
          <div className="glass-panel rounded-3xl p-8 md:p-10 relative overflow-hidden flex flex-col md:flex-row gap-8 items-center">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/20 rounded-full blur-2xl" />
            <div className="space-y-4 md:w-2/3">
              <h2 className="text-2xl font-bold text-white">About the Application</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                This project demonstrates static-site rendering properties of the Next.js App Router combined with the style-first engine of Tailwind CSS v4. Standard assets are pre-rendered at compile time using static parameters, allowing for highly fast responses, sub-millisecond response times, and premium glassmorphic UI.
              </p>
            </div>
            <div className="md:w-1/3 flex flex-wrap gap-3">
              <span className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-300">Next.js 16 (App Router)</span>
              <span className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-300">Tailwind CSS v4</span>
              <span className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-300">React 19 Hooks</span>
              <span className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-zinc-300">Static generation (SSG)</span>
            </div>
          </div>
        </section>

        {/* Featured Blog Highlight (Only show when no filters are set) */}
        {!searchQuery && selectedCategory === "All" && featuredBlog && (
          <section className="mb-20">
            <h2 className="text-xl font-semibold tracking-wider text-zinc-400 uppercase mb-6">Featured Post</h2>
            <div className="glass-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group">
              <div className="lg:col-span-7 relative h-64 sm:h-96 lg:h-auto overflow-hidden">
                <Image
                  src={featuredBlog.bannerImage}
                  alt={featuredBlog.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              </div>
              <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="px-3.5 py-1 rounded-full text-xs font-semibold text-brand-purple bg-brand-purple/10 border border-brand-purple/20">
                    {featuredBlog.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-brand-purple transition-colors duration-300">
                    <Link href={`/blogs/${featuredBlog.slug}`}>
                      {featuredBlog.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed line-clamp-3">
                    {featuredBlog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-brand-purple to-brand-pink flex items-center justify-center font-bold text-white text-xs">
                      {featuredBlog.author[0]}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white">{featuredBlog.author}</p>
                      <p className="text-[10px] text-zinc-500">{featuredBlog.date} • {featuredBlog.readTime}</p>
                    </div>
                  </div>
                  <Link
                    href={`/blogs/${featuredBlog.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-gradient-to-r from-brand-purple to-brand-pink px-4 py-2 rounded-xl hover:opacity-90 shadow transition-opacity"
                  >
                    Read Story
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Listing Filters & Latest Blogs Grid */}
        <section id="latest-blogs" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white mb-2">Latest Publications</h2>
              <p className="text-sm text-zinc-400">Discover recent guides and engineering articles.</p>
            </div>
            
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-brand-purple to-brand-pink text-white shadow-md shadow-brand-purple/20"
                      : "bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 border border-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Blogs Grid */}
          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col h-full group"
                >
                  {/* Blog Banner */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={blog.bannerImage}
                      alt={blog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold text-white bg-zinc-950/70 border border-white/10 backdrop-blur-md uppercase tracking-wider">
                      {blog.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-medium">
                        <span>{blog.date}</span>
                        <span>•</span>
                        <span>{blog.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-brand-pink transition-colors duration-300 line-clamp-2 leading-snug">
                        <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Author & Read More */}
                    <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-brand-purple to-brand-pink flex items-center justify-center font-bold text-white text-[10px]">
                          {blog.author[0]}
                        </div>
                        <span className="text-[11px] font-medium text-zinc-300">{blog.author}</span>
                      </div>
                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple group-hover:text-brand-pink transition-colors"
                      >
                        Read More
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
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-16 text-center max-w-xl mx-auto mt-12">
              <svg
                className="w-12 h-12 text-zinc-600 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="text-lg font-bold text-white mb-2">No publications found</h3>
              <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                We couldn't find any articles matching "{searchQuery}" in category "{selectedCategory}". Try checking your spelling or adjusting your filters.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
