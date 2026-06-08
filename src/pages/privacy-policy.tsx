// src/pages/PrivacyPolicy.tsx

import LegalLayout from "@/components/LegalLayout";

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>Last Updated: April 10, 2026</p>

      <h2 className="font-semibold text-foreground">Information We Collect</h2>
      <p>
        We do not collect any personally identifiable information unless
        voluntarily provided. However, we may automatically collect non-personal
        data such as browser type, device information, IP address, and usage
        behavior.
      </p>

      <h2 className="font-semibold text-foreground">How We Use Information</h2>
      <p>
        This data is used to improve website functionality, enhance user
        experience, maintain security, and analyze performance.
      </p>

      <h2 className="font-semibold text-foreground">Cookies</h2>
      <p>
        We use cookies to store user preferences and analyze traffic. You can
        disable cookies in your browser settings.
      </p>

      <h2 className="font-semibold text-foreground">Third-Party Services</h2>
      <p>
        We may use services like Google Analytics and Google AdSense. These
        services may collect data according to their own policies.
      </p>

      <h2 className="font-semibold text-foreground">Data Security</h2>
      <p>
        We take reasonable measures to protect your data, but we cannot
        guarantee absolute security.
      </p>

      <h2 className="font-semibold text-foreground">User Responsibility</h2>
      <p>
        Users are responsible for ensuring that their use of this website
        complies with applicable laws and regulations.
      </p>

      <h2 className="font-semibold text-foreground">Changes to This Policy</h2>
      <p>We may update this Privacy Policy at any time without prior notice.</p>

      <h2 className="font-semibold text-foreground">Contact</h2>
      <p>pinsavefree@gmail.com</p>
    </LegalLayout>
  );
}
