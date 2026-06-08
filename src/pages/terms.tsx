// src/pages/Terms.tsx

import LegalLayout from "@/components/LegalLayout";

export default function Terms() {
  return (
    <LegalLayout title="Terms & Conditions">
      <p>Last Updated: April 10, 2026</p>

      <h2 className="font-semibold text-foreground">Acceptance of Terms</h2>
      <p>
        By accessing and using this website, you agree to comply with these
        Terms.
      </p>

      <h2 className="font-semibold text-foreground">Use of Service</h2>
      <p>
        This tool is provided for personal and non-commercial use only. Any
        misuse, automated abuse, or illegal usage is strictly prohibited.
      </p>

      <h2 className="font-semibold text-foreground">Content Responsibility</h2>
      <p>
        We do not host or store any media content. Users are solely responsible
        for the content they access or download using this tool.
      </p>

      <h2 className="font-semibold text-foreground">Copyright Compliance</h2>
      <p>
        You agree not to download or use copyrighted material without proper
        permission. We are not responsible for misuse of content.
      </p>

      <h2 className="font-semibold text-foreground">Service Availability</h2>
      <p>
        We reserve the right to modify, suspend, or discontinue the service at
        any time.
      </p>

      <h2 className="font-semibold text-foreground">Limitation of Liability</h2>
      <p>
        We shall not be held liable for any damages, data loss, misuse, or legal
        issues arising from the use of this tool.
      </p>

      <h2 className="font-semibold text-foreground">Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless Pinsavefree from any claims,
        damages, or legal disputes arising from your use of the service.
      </p>

      <h2 className="font-semibold text-foreground">Contact</h2>
      <p>pinsavefree@gmail.com</p>
    </LegalLayout>
  );
}
