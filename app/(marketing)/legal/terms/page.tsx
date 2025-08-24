export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="prose prose-slate dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Last updated: January 15, 2024
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">1. Agreement to Terms</h2>
          <p className="mb-4">
            By accessing and using FixiDesk (&quot;the Service&quot;), you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service (&quot;Terms&quot;) apply to all users of the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
          <p className="mb-4">
            FixiDesk is an AI-powered helpdesk automation platform that enables businesses to handle support, sales, and customer engagement. The Service includes:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>AI-powered conversation management</li>
            <li>Customer relationship management tools</li>
            <li>Analytics and reporting features</li>
            <li>Integration capabilities with third-party services</li>
            <li>White-label branding options</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
          <p className="mb-4">
            To access certain features of the Service, you must create an account. You are responsible for:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>Maintaining the confidentiality of your account credentials</li>
            <li>All activities that occur under your account</li>
            <li>Providing accurate and complete information</li>
            <li>Promptly updating your account information</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">4. Acceptable Use</h2>
          <p className="mb-4">
            You agree not to use the Service to:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on intellectual property rights</li>
            <li>Transmit malicious code or spam</li>
            <li>Interfere with the Service&apos;s operation</li>
            <li>Access data not intended for you</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">5. Privacy and Data Protection</h2>
          <p className="mb-4">
            Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information when you use the Service. By using the Service, you consent to the collection and use of your information as described in our Privacy Policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">6. Subscription and Payment</h2>
          <p className="mb-4">
            Some features of the Service require a paid subscription. By subscribing, you agree to:
          </p>
          <ul className="list-disc list-inside mb-4 space-y-2">
            <li>Pay all applicable fees and charges</li>
            <li>Provide accurate payment information</li>
            <li>Allow automatic billing for recurring subscriptions</li>
            <li>Pay any applicable taxes</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
          <p className="mb-4">
            The Service and its content are protected by intellectual property laws. FixiDesk retains all rights, title, and interest in the Service. You are granted a limited, non-exclusive license to use the Service in accordance with these Terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
          <p className="mb-4">
            To the maximum extent permitted by law, FixiDesk shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business interruption.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">9. Termination</h2>
          <p className="mb-4">
            We may terminate or suspend your account and access to the Service at our sole discretion, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
          <p className="mb-4">
            We reserve the right to modify these Terms at any time. We will notify users of any material changes via email or through the Service. Your continued use of the Service after such changes constitutes acceptance of the new Terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
          <p className="mb-4">
            If you have any questions about these Terms of Service, please contact us at:
          </p>
          <div className="bg-muted p-4 rounded-lg">
            <p>Email: legal@fixidesk.com</p>
            <p>Address: 123 Business Street, San Francisco, CA 94107</p>
          </div>
        </section>
      </div>
    </div>
  )
}
