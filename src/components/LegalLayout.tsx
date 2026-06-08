// src/components/LegalLayout.tsx

import { Link } from "react-router-dom";
import { Video } from "lucide-react";

const LegalLayout = ({ title, children }: any) => {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* HEADER */}
      <header className="border-b border-border bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <Video className="w-5 h-5 text-primary" /> Pinsavefree
          </Link>

          <div className="flex gap-4 text-sm">
            <Link to="/">Home</Link>
            <Link to="/blog">Blog</Link>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="container mx-auto px-4 py-10 max-w-3xl flex-1">
        <h1 className="text-3xl font-bold mb-6">{title}</h1>

        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          {children}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pinsavefree.com. All rights reserved.
      </footer>
    </main>
  );
};

export default LegalLayout;
