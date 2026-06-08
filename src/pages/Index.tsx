import { DownloadForm } from "@/components/DownloadForm";
import { blogs } from "@/data/blogs";
import { Video, Shield, Zap, Download } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* SEO Hidden Content (for ranking) */}
      <h1 className="hidden">
        Pinterest Video Downloader HD Without Watermark Free Online
      </h1>

      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="relative container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-xl mx-auto">
          {/* Header */}
          <header className="text-center mb-10 space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-2">
              <Video className="w-7 h-7 text-primary" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Pinterest Video{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Downloader
              </span>
            </h2>

            <p className="text-muted-foreground text-sm md:text-base">
              Download Pinterest videos in HD without watermark – fast, free &
              no login required
            </p>
          </header>

          {/* Download Card */}
          <div className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-8">
            <DownloadForm />
          </div>

          {/* FEATURES */}
          <section className="mt-10 grid sm:grid-cols-3 gap-6 text-center">
            {[
              {
                icon: Zap,
                title: "Fast Download",
                desc: "Download videos in seconds",
              },
              { icon: Shield, title: "No Watermark", desc: "Clean HD videos" },
              {
                icon: Download,
                title: "Secure Tool",
                desc: "We don’t store data",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border bg-muted/30 hover:shadow-md transition"
              >
                <div className="mx-auto mb-3 w-10 h-10 flex items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {item.desc}
                </p>
              </div>
            ))}
          </section>

          {/* HOW IT WORKS */}
          <section className="mt-16">
            <h2 className="text-center font-semibold mb-8">
              How to Download Pinterest Videos
            </h2>

            <div className="grid sm:grid-cols-3 gap-6 text-center">
              {[
                "Copy the Pinterest video URL",
                "Paste the link above",
                "Click download and save",
              ].map((step, i) => (
                <div key={i}>
                  <div className="w-10 h-10 mx-auto rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <p className="text-sm mt-2 text-muted-foreground">{step}</p>
                </div>
              ))}
            </div>
          </section>

          {/* SEO CONTENT */}
          <section className="mt-16 max-w-3xl mx-auto">
            <h2 className="text-xl font-semibold mb-4">
              Pinterest Video Downloader Without Watermark
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Use our free Pinterest video downloader to download Pinterest
              videos, reels, and GIFs in HD quality. This tool works online
              without any app or login. Save videos instantly on mobile,
              desktop, or tablet. Fast, secure, and unlimited downloads
              available.
            </p>
          </section>
          {/* WHY USE THIS TOOL */}
          <section className="mt-16 max-w-3xl mx-auto space-y-6">
            <h2 className="text-xl font-semibold">
              Why Choose Our Pinterest Downloader?
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              There are many Pinterest video downloaders available, but most are
              slow, full of ads, or require login. Our tool is optimized for
              performance, user experience, and SEO-friendly architecture. It
              loads fast, works on all browsers, and delivers high-quality
              results instantly.
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Whether you are a content creator, student, or casual user, this
              tool helps you save Pinterest content easily for offline viewing,
              editing, or sharing.
            </p>
          </section>

          {/* FAQ SECTION */}
          <section className="mt-16 max-w-3xl mx-auto space-y-6">
            <h2 className="text-xl font-semibold">
              Frequently Asked Questions
            </h2>

            <div className="text-sm text-muted-foreground space-y-4">
              <p>
                <strong>Is this Pinterest video downloader free?</strong>
                <br />
                Yes, our tool is completely free to use with unlimited
                downloads.
              </p>

              <p>
                <strong>
                  Can I download Pinterest videos without watermark?
                </strong>
                <br />
                Yes, all videos are downloaded in clean HD format without
                watermark.
              </p>

              <p>
                <strong>Do I need to create an account?</strong>
                <br />
                No, there is no login or signup required.
              </p>

              <p>
                <strong>Does it work on mobile devices?</strong>
                <br />
                Yes, it works perfectly on Android, iPhone, tablets, and
                desktops.
              </p>

              <p>
                <strong>Is it safe to use?</strong>
                <br />
                Yes, we do not store any user data or downloaded content.
              </p>
            </div>
          </section>

          {/* BLOG / INTERNAL LINKS */}
          <section className="mt-16">
            <h2 className="text-lg font-semibold mb-4">Popular Guides</h2>

            <div className="flex flex-col gap-2 text-primary text-sm">
              {blogs.slice(0, 5).map((blog) => (
                <Link
                  key={blog.slug}
                  to={`/blog/${blog.slug}`}
                  className="rounded-lg transition bg-muted/30"
                >
                  <h3 className="font-medium">{blog.title}</h3>
                </Link>
              ))}
            </div>
          </section>
          <div className="mt-10 text-xs text-muted-foreground">
            pinterest video downloader, download pinterest video, pinterest
            reels downloader, pinterest video without watermark, pinterest video
            download hd
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <div className="flex flex-wrap justify-center gap-4 mb-3">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/disclaimer">Disclaimer</Link>
          <Link to="/blog">blog</Link>
        </div>

        <p className="text-xs">
          © {new Date().getFullYear()} Pinsavefree .com Downloader. This tool is
          not affiliated with Pinterest.
        </p>
      </footer>
    </main>
  );
};

export default Index;
