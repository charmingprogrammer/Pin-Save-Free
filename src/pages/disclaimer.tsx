// src/pages/Disclaimer.tsx

import LegalLayout from "@/components/LegalLayout";

export default function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer">
      <p>Last Updated: April 10, 2026</p>

      <p>
        Pinsavefree is an independent tool and is not affiliated with Pinterest
        or any third-party platforms.
      </p>

      <h2 className="font-semibold text-foreground">Content Ownership</h2>
      <p>
        All trademarks, videos, and content belong to their respective owners.
      </p>

      <h2 className="font-semibold text-foreground">User Responsibility</h2>
      <p>
        Users are fully responsible for how they use downloaded content. We do
        not encourage copyright infringement.
      </p>

      <h2 className="font-semibold text-foreground">Fair Use</h2>
      <p>This tool is intended for personal and educational use only.</p>

      <h2 className="font-semibold text-foreground">No Warranty</h2>
      <p>
        The service is provided "as is" without any guarantees of reliability,
        availability, or accuracy.
      </p>

      <h2 className="font-semibold text-foreground">External Links</h2>
      <p>
        We are not responsible for content on external websites linked from our
        platform.
      </p>

      <h2 className="font-semibold text-foreground">Contact</h2>
      <p>pinsavefree@gmail.com</p>
    </LegalLayout>
  );
}
