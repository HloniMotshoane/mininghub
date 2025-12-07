import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicy() {
  const lastUpdated = new Date().toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20">
        <div className="container mx-auto px-4 lg:px-8 py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="max-w-4xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: {lastUpdated}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                <p className="text-muted-foreground leading-relaxed">
                  OreX, operated by Siyakha Tech Solutions (Pty) Ltd ("we", "us", or "our"), is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. We comply with the Protection of Personal Information Act (POPIA) of South Africa and other applicable data protection laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>

                <h3 className="text-xl font-semibold mb-3 mt-6">Personal Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may collect the following personal information:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Name and contact details (email address, phone number)</li>
                  <li>Company name and business registration details</li>
                  <li>Physical address and location information</li>
                  <li>Identity verification documents</li>
                  <li>Professional qualifications and certifications</li>
                  <li>Banking and payment information (for transactions)</li>
                </ul>

                <h3 className="text-xl font-semibold mb-3 mt-6">Usage Information</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We automatically collect certain information when you use our platform:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Device information and browser type</li>
                  <li>IP address and location data</li>
                  <li>Pages visited and features used</li>
                  <li>Time and date of access</li>
                  <li>Referring website or application</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use collected information for the following purposes:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>To provide and maintain our Service</li>
                  <li>To process user registration and manage accounts</li>
                  <li>To verify user identity and business credentials</li>
                  <li>To facilitate communication between users</li>
                  <li>To process and complete transactions</li>
                  <li>To send administrative notifications and updates</li>
                  <li>To improve our platform and user experience</li>
                  <li>To detect and prevent fraud or abuse</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. Information Sharing and Disclosure</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may share your information in the following circumstances:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li><strong>With other users:</strong> Profile information and listings are visible to other platform users as necessary for the Service</li>
                  <li><strong>Service providers:</strong> We may share information with third-party vendors who assist in operating our platform</li>
                  <li><strong>Legal requirements:</strong> We may disclose information when required by law or to protect our rights</li>
                  <li><strong>Business transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  We do not sell your personal information to third parties for marketing purposes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your personal information, including:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Secure authentication mechanisms</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and employee training</li>
                  <li>Secure data storage infrastructure</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  However, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security of your data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. Data Retention</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When data is no longer needed, we will securely delete or anonymize it.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. Your Rights Under POPIA</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Under the Protection of Personal Information Act (POPIA), you have the right to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Access your personal information we hold</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to the processing of your information</li>
                  <li>Request restriction of processing</li>
                  <li>Receive your data in a portable format</li>
                  <li>Withdraw consent where processing is based on consent</li>
                  <li>Lodge a complaint with the Information Regulator</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  To exercise these rights, please contact us at info@orex.info.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Cookies and Tracking Technologies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Maintain your session and remember your preferences</li>
                  <li>Analyze platform usage and improve our services</li>
                  <li>Ensure platform security</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  You can control cookies through your browser settings. Note that disabling cookies may affect platform functionality.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. International Data Transfers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our platform serves users across Africa. Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for such transfers in compliance with applicable data protection laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. Children's Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected personal information from a child, we will take steps to delete such information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">11. Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">12. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
                </p>
                <div className="mt-4 p-6 bg-secondary/50 rounded-lg border border-border">
                  <p className="text-foreground font-semibold">Information Officer</p>
                  <p className="text-foreground">Siyakha Tech Solutions (Pty) Ltd</p>
                  <p className="text-muted-foreground">Rivonia, Sandton, 2191</p>
                  <p className="text-muted-foreground">South Africa</p>
                  <a href="mailto:info@orex.info" className="text-primary hover:underline">info@orex.info</a>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}