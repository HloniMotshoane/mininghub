import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermsOfService() {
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
              Terms of Service
            </h1>
            <p className="text-muted-foreground mb-8">
              Last updated: {lastUpdated}
            </p>

            <div className="prose prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the OreX platform ("Service"), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Service. OreX is operated by Siyakha Tech Solutions (Pty) Ltd, based in Rivonia, Sandton, South Africa.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
                <p className="text-muted-foreground leading-relaxed">
                  OreX is a digital marketplace platform designed for the mining industry, connecting equipment owners, service providers, mining companies, contractors, and investors. Our platform facilitates:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Equipment and fleet listings for sale or rental</li>
                  <li>Service provider listings and discovery</li>
                  <li>Mining project and opportunity postings</li>
                  <li>Direct messaging between verified users</li>
                  <li>Investment interest expression and facilitation</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">3. User Registration and Accounts</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To access certain features of the Service, you must register for an account. You agree to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Provide accurate, current, and complete information during registration</li>
                  <li>Maintain and promptly update your account information</li>
                  <li>Maintain the security of your password and account</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">4. Verification Requirements</h2>
                <p className="text-muted-foreground leading-relaxed">
                  OreX implements a verification system to ensure platform integrity. Users may be required to submit documentation for verification, including but not limited to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Company registration documents</li>
                  <li>Identity verification documents</li>
                  <li>Mining licenses and permits</li>
                  <li>Safety certifications and compliance documentation</li>
                  <li>Equipment ownership documentation</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  Verified status does not constitute an endorsement by OreX. Users must conduct their own due diligence before entering into any agreements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">5. User Conduct</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Post false, misleading, or fraudulent listings or information</li>
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe upon the rights of others</li>
                  <li>Use the Service for any illegal or unauthorized purpose</li>
                  <li>Interfere with or disrupt the Service or servers</li>
                  <li>Attempt to gain unauthorized access to any part of the Service</li>
                  <li>Upload content that is not mining-industry relevant</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">6. Listings and Transactions</h2>
                <p className="text-muted-foreground leading-relaxed">
                  OreX serves as a platform to connect parties. We do not:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-4 space-y-2">
                  <li>Guarantee the quality, safety, or legality of listed items or services</li>
                  <li>Guarantee the truth or accuracy of listings</li>
                  <li>Guarantee that buyers or sellers will complete transactions</li>
                  <li>Act as an agent for any user</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mt-4">
                  All transactions are between the parties directly. Users are responsible for complying with all applicable laws regarding their transactions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Service and its original content, features, and functionality are owned by Siyakha Tech Solutions (Pty) Ltd and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">8. Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To the maximum extent permitted by law, OreX and Siyakha Tech Solutions (Pty) Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">9. Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the Republic of South Africa, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">10. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify or replace these Terms at any time. Material changes will be notified via the Service or email. Your continued use of the Service after changes constitutes acceptance of the new Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">11. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 p-6 bg-secondary/50 rounded-lg border border-border">
                  <p className="text-foreground font-semibold">Siyakha Tech Solutions (Pty) Ltd</p>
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