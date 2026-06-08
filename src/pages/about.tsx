// src/pages/About.tsx

import LegalLayout from "@/components/LegalLayout";

export default function About() {
  return (
    <LegalLayout title="About Us">
      <p>
        Pinsavefree is a free online tool that allows users to download
        Pinterest videos quickly and easily.
      </p>

      <h2 className="font-semibold text-foreground">Our Mission</h2>
      <p>
        To provide a fast, secure, and user-friendly downloading experience for
        everyone.
      </p>

      <h2 className="font-semibold text-foreground">What We Offer</h2>
      <ul className="list-disc pl-5">
        <li>HD video downloads</li>
        <li>No login required</li>
        <li>Fast and unlimited downloads</li>
        <li>Works on all devices</li>
      </ul>

      <h2 className="font-semibold text-foreground">Our Vision</h2>
      <p>
        To become the most reliable and user-friendly downloading platform
        globally.
      </p>

      <h2 className="font-semibold text-foreground">Contact</h2>
      <p>pinsavefree@gmail.com</p>
    </LegalLayout>
  );
}
