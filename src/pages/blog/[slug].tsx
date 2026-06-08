import { useParams } from "react-router-dom";
import { blogs } from "@/data/blogs";
import { DownloadForm } from "@/components/DownloadForm";
import { Video, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPage = () => {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) return <div>Page not found</div>;

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* SCHEMA MARKUP */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: blog.title,
            description: blog.content.slice(0, 150),
            author: {
              "@type": "Organization",
              name: "Pinsavefree",
            },
          }),
        }}
      />

      {/* FAQ SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is this Pinterest video downloader free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, it is completely free.",
                },
              },
              {
                "@type": "Question",
                name: "Can I download videos without watermark?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, HD videos without watermark are supported.",
                },
              },
            ],
          }),
        }}
      />

      {/* ✅ HEADER */}
      <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <Video className="w-5 h-5 text-primary" /> Pinsavefree
          </Link>

          {/* Right Side Links */}
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <Link to="/#tool" className="hover:text-primary">
              Tools
            </Link>
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="container mx-auto px-4 py-10 max-w-3xl flex-1">
        {/* META */}
        <div className="flex gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> 5 min read
          </span>
        </div>

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-6">{blog.title}</h1>

        {/* CONTENT */}
        <article className="space-y-6 text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
          <p>{blog.content}</p>
        </article>

        {/* CTA */}
        <div className="mt-12 bg-card border border-border rounded-2xl p-6 text-center">
          <h2 className="text-lg font-semibold mb-2">Download Now 🚀</h2>
          <DownloadForm />
        </div>

        {/* INTERNAL LINKS */}
        <div className="mt-12">
          <h3 className="text-center font-semibold mb-4">More Guides</h3>
          <div className="grid gap-2">
            {blogs
              .filter((b) => b.slug !== slug)
              .slice(0, 5)
              .map((b) => (
                <Link
                  key={b.slug}
                  to={`/blog/${b.slug}`}
                  className="p-3 border rounded-lg hover:bg-muted"
                >
                  {b.title}
                </Link>
              ))}
          </div>
        </div>

        {/* KEYWORDS */}
        <div className="mt-12 text-xs text-muted-foreground text-center">
          pinterest video downloader, pinterest reels downloader, pinterest
          video download hd, pinterest video without watermark, pinterest video
          saver online
        </div>
      </div>

      {/* ✅ FOOTER */}
      <footer className="border-t border-border bg-background mt-10">
        <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            {/* Brand */}
            <div>
              <h4 className="font-semibold text-foreground mb-2">
                Pinsavefree
              </h4>
              <p>
                Free online Pinterest video downloader. Fast, secure and easy to
                use.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-2">
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
              <Link to="/contact" className="hover:text-primary">
                Contact
              </Link>
              <Link to="/privacy-policy" className="hover:text-primary">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-primary">
                Terms & Conditions
              </Link>
              <Link to="/disclaimer" className="hover:text-primary">
                Disclaimer
              </Link>
            </div>
          </div>

          {/* Bottom */}
          <div className="text-center mt-6 text-xs">
            © {new Date().getFullYear()} Pinsavefree. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
};

export default BlogPage;
