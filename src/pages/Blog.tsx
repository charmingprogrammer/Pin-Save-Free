// src/pages/BlogListPage.tsx

import { blogs } from "@/data/blogs";
import { Link } from "react-router-dom";
import { Video } from "lucide-react";

const Blog = () => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* HEADER */}
      <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <Video className="w-5 h-5 text-primary" /> Pinsavefree
          </Link>

          <div className="flex gap-4 text-sm font-medium">
            <Link to="/">Home</Link>
            <Link to="/#tool">Tools</Link>
            <Link to="/blog">Blog</Link>
          </div>
        </div>
      </header>

      {/* BLOG LIST */}
      <div className="container mx-auto px-4 py-10 max-w-4xl flex-1">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Pinterest Video Download Guides
        </h1>

        <div className="grid gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              to={`/blog/${blog.slug}`}
              className="p-5 border rounded-xl hover:shadow-md transition bg-card"
            >
              <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {blog.content.slice(0, 120)}...
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-border bg-background mt-10">
        <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2">
                Pinsavefree
              </h4>
              <p>
                Free online Pinterest video downloader. Fast, secure and easy to
                use.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/disclaimer">Disclaimer</Link>
            </div>
          </div>

          <div className="text-center mt-6 text-xs">
            © {new Date().getFullYear()} Pinsavefree
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Blog;
