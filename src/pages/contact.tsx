// src/pages/Contact.tsx

import LegalLayout from "@/components/LegalLayout";

export default function Contact() {
  return (
    <LegalLayout title="Contact Us">
      <p>We’d love to hear from you 😊</p>

      <h2 className="font-semibold text-foreground">Email</h2>
      <p>pinsavefree@gmail.com</p>

      <h2 className="font-semibold text-foreground">Response Time</h2>
      <p>We typically respond within 24–48 hours.</p>

      <h2 className="font-semibold text-foreground">Support</h2>
      <p>
        For technical issues, feedback, or business inquiries, feel free to
        contact us anytime.
      </p>
    </LegalLayout>
  );
}
