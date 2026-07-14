export const blogs = [
  {
    slug: "nextjs-routing",
    title: "Next.js Routing: A Deep Dive into App Router & Dynamic Routing",
    author: "Sarah Jenkins",
    authorRole: "Principal Frontend Architect",
    authorAvatar: "/images/avatar-sarah.png",
    date: "July 10, 2026",
    readTime: "6 min read",
    category: "Next.js",
    bannerImage: "/images/nextjs-routing.png",
    excerpt: "Learn how Next.js App Router handles nested routes, route groups, dynamic parameters, and how to configure static site generation (SSG) with generateStaticParams.",
    content: `
      <p class="lead">Next.js has revolutionized React development by making routing intuitive and extremely powerful. With the introduction of the App Router, routing shifted from a file-name matching scheme to a folder-hierarchy model. This deep dive will explore how static routing, dynamic routing, nested layouts, and static blog generation work together under the hood.</p>
      
      <h2>1. The Foundation of Directory-Based Routing</h2>
      <p>In the Next.js App Router, folders define routes. A route is a single path of nested folders, following the file system hierarchy from the root <code>app</code> directory down to a leaf folder containing a <code>page.js</code> file.</p>
      
      <ul>
        <li><code>app/page.js</code> maps to <code>/</code></li>
        <li><code>app/about/page.js</code> maps to <code>/about</code></li>
        <li><code>app/blogs/[slug]/page.js</code> maps to a dynamic route like <code>/blogs/nextjs-routing</code></li>
      </ul>
      
      <h2>2. Nested Layouts and Shared State</h2>
      <p>One of the most powerful features of the App Router is nested layouts. A layout is UI shared between multiple routes. When navigating, layouts preserve state, remain interactive, and do not re-render.</p>
      <pre><code>// app/blogs/layout.js
export default function BlogLayout({ children }) {
  return (
    &lt;div class=\"blog-wrapper\"&gt;
      &lt;aside class=\"blog-sidebar\"&gt;Sidebar Navigation&lt;/aside&gt;
      &lt;main&gt;{children}&lt;/main&gt;
    &lt;/div&gt;
  );
}</code></pre>
      <p>This hierarchy ensures headers, footers, sidebars, and custom navigation widgets remain loaded while only the main content swaps out during route changes.</p>

      <h2>3. Dynamic Routing & generateStaticParams</h2>
      <p>For dynamic segments (like blog slugs), we use brackets: <code>[slug]</code>. Next.js passes the slug as a parameter to the component. But how do we make these dynamic pages static at build time? That is where <code>generateStaticParams</code> comes in.</p>
      <p>By exporting a <code>generateStaticParams</code> function from a dynamic route page, Next.js will pre-render those specific pages during the build phase instead of rendering them on-demand. This increases performance dramatically, delivering instant static HTML pages via CDN.</p>
      
      <pre><code>// app/blogs/[slug]/page.js
export async function generateStaticParams() {
  // Fetch or define slugs
  return [
    { slug: 'nextjs-routing' },
    { slug: 'tailwind-css-v4' },
    { slug: 'react-19-features' }
  ];
}</code></pre>

      <h2>4. Best Practices for Navigation</h2>
      <p>Always use the Next.js <code>Link</code> component (<code>import Link from 'next/link'</code>) rather than standard anchor tags. The <code>Link</code> component pre-fetches viewport links in the background, making page transitions feel instantaneous by loading route chunks before the user even clicks them!</p>
      
      <p>In conclusion, Next.js routing is a robust structure that enables complex layouts and highly performant static generations with minimal effort. Happy coding!</p>
    `,
    related: ["tailwind-css-v4", "react-19-features"]
  },
  {
    slug: "tailwind-css-v4",
    title: "Exploring the New Features in Tailwind CSS v4.0",
    author: "Marc Verney",
    authorRole: "Design System Engineer",
    authorAvatar: "/images/avatar-marc.png",
    date: "July 12, 2026",
    readTime: "5 min read",
    category: "CSS & Styling",
    bannerImage: "/images/tailwind-v4.png",
    excerpt: "Tailwind CSS v4.0 introduces an all-new high-performance compiler, zero-config styling, first-class CSS custom properties, and native dark mode detection.",
    content: `
      <p class="lead">Tailwind CSS v4.0 is here, and it represents a complete redesign of the framework. Built from the ground up for speed, efficiency, and a closer alignment with modern CSS specifications, v4.0 simplifies configuration and takes styling performance to a whole new level.</p>
      
      <h2>1. The Oxide Compiler: Lightning Fast Builds</h2>
      <p>The headline feature of Tailwind CSS v4.0 is the brand new rust-based engine, codenamed \"Oxide\". This engine processes styles up to 10x faster than the previous PostCSS-based compiler. In large projects, full builds drop from seconds to milliseconds, making the hot-reloading loop feel instantaneous.</p>
      
      <h2>2. CSS-First Configuration</h2>
      <p>Gone are the days of a bloated <code>tailwind.config.js</code> file. In v4.0, configuration is done entirely inside your main CSS file using CSS variables and <code>@theme</code> directives. This design brings config variables directly into the browser's inspection panel, making debugging a breeze.</p>
      
      <pre><code>/* app/globals.css */
@import \"tailwindcss\";

@theme {
  --color-primary-glow: #6366f1;
  --font-display: \"Outfit\", sans-serif;
  --animate-float: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}</code></pre>

      <h2>3. First-Class Custom Utilities & CSS variables</h2>
      <p>Tailwind v4.0 generates real CSS custom properties for your entire theme automatically. If you define <code>--color-brand: #3b82f6</code>, you can use it as <code>bg-brand</code>, or use <code>var(--color-brand)</code> directly in raw CSS blocks. Additionally, all utilities are lighter, using modern features like CSS grids and layout containers natively without polyfills.</p>

      <h2>4. Dynamic Dark Mode Out-Of-The-Box</h2>
      <p>Tailwind CSS v4.0 simplifies dark mode. It detects dark mode settings automatically through CSS media queries and native element attributes without requiring a complex setup. By default, it responds to the system setting but can be customized to toggle manually using parent class rules.</p>
      
      <p>If you haven't upgraded yet, Tailwind v4.0 is a massive leap forward. The setup is cleaner, the builds are faster, and the styling possibilities are endless.</p>
    `,
    related: ["nextjs-routing", "react-19-features"]
  },
  {
    slug: "react-19-features",
    title: "React 19: Server Actions, Suspense, and New Hooks Demystified",
    author: "Elena Rostov",
    authorRole: "Senior React Core Contributor",
    authorAvatar: "/images/avatar-elena.png",
    date: "July 13, 2026",
    readTime: "8 min read",
    category: "React",
    bannerImage: "/images/react-19.png",
    excerpt: "Dive deep into the major architectural updates in React 19, including Server Actions, ref as a prop, document metadata injection, and the new use() hook.",
    content: `
      <p class="lead">React 19 marks one of the most critical updates in React's lifecycle, introducing native server integrations, advanced form handling APIs, and cleaner component-level paradigms. Let's break down the major features and how to leverage them today.</p>
      
      <h2>1. Server Actions: Unified Client-Server Functions</h2>
      <p>Server Actions allow client-side components to invoke server-side database operations directly without manually writing REST API endpoints or managing fetch requests. By defining a function with the <code>\"use server\"</code> directive, React coordinates the network request automatically.</p>
      
      <pre><code>// Client Component triggering a Server Action
import { subscribeNewsletter } from './actions';

export default function SubscriberForm() {
  return (
    &lt;form action={subscribeNewsletter}&gt;
      &lt;input type=\"email\" name=\"email\" /&gt;
      &lt;button type=\"submit\"&gt;Subscribe&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>

      <h2>2. Enhanced Form State with useActionState & useFormStatus</h2>
      <p>Handling form loading states and server responses is simplified in React 19 with the new hook <code>useActionState</code> (formerly <code>useFormState</code>). It keeps track of the pending status and returning message payload automatically.</p>
      <pre><code>const [state, formAction, isPending] = useActionState(
  async (prevState, formData) => {
    const email = formData.get(\"email\");
    return await saveToDb(email);
  },
  null
);</code></pre>
      <p>We also have <code>useFormStatus</code>, which allows child components (like buttons) to read the parent form's submission state without prop-drilling.</p>

      <h2>3. The use() Hook for Promises and Context</h2>
      <p>React 19 introduces a new API to read promises and context in render: <code>use()</code>. Unlike traditional hooks, <code>use()</code> can be called conditionally and inside loops, allowing you to fetch data or consume contexts dynamically.</p>
      <pre><code>import { use } from 'react';

function WeatherDisplay({ weatherPromise }) {
  const weather = use(weatherPromise);
  return &lt;div&gt;Current Temp: {weather.temp}°C&lt;/div&gt;;
}</code></pre>

      <h2>4. Small Enhancements, Big Impact</h2>
      <p>React 19 cleans up several legacy pain points:</p>
      <ul>
        <li><strong>Ref as a Prop:</strong> You can now pass <code>ref</code> as a standard prop! No more <code>forwardRef</code> boilerplate required.</li>
        <li><strong>Metadata support:</strong> You can place <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, and <code>&lt;link&gt;</code> tags directly inside your components, and React will automatically hoist them into the HTML document head.</li>
      </ul>
      
      <p>React 19 aligns the framework with modern component architectures, building a robust bridge between server-side data fetching and client-side rendering capabilities.</p>
    `,
    related: ["nextjs-routing", "tailwind-css-v4"]
  }
];
