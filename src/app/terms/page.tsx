import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Terms of Service | BuildNest Pakistan',
  description: 'Terms of service and user agreements for BuildNest Pakistan.',
};

export default function TermsPage() {
  const lastUpdated = "July 1, 2026";

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/4 hidden lg:block">
          <div className="sticky top-24 bg-card rounded-xl shadow-sm border border-border p-6">
            <h3 className="font-semibold text-lg mb-4 text-foreground">Table of Contents</h3>
            <nav className="space-y-3 text-sm text-muted-foreground">
              <a href="#acceptance" className="block hover:text-primary transition-colors">1. Acceptance of Terms</a>
              <a href="#user-accounts" className="block hover:text-primary transition-colors">2. User Accounts</a>
              <a href="#property-listings" className="block hover:text-primary transition-colors">3. Property Listings</a>
              <a href="#construction-services" className="block hover:text-primary transition-colors">4. Construction Services</a>
              <a href="#payments" className="block hover:text-primary transition-colors">5. Payments & Fees</a>
              <a href="#liability" className="block hover:text-primary transition-colors">6. Limitation of Liability</a>
              <a href="#disputes" className="block hover:text-primary transition-colors">7. Dispute Resolution</a>
              <a href="#modifications" className="block hover:text-primary transition-colors">8. Modifications</a>
            </nav>
          </div>
        </div>

        <div className="lg:w-3/4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-muted-foreground">
            <p className="lead text-lg">
              Welcome to BuildNest Pakistan. These Terms of Service ("Terms") govern your access to and use of our website, services, and platform. By accessing or using our platform, you agree to be bound by these Terms.
            </p>

            <section id="acceptance" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">1. Acceptance of Terms</h2>
              <p>
                By creating an account, accessing, or using any part of BuildNest Pakistan, you agree to these Terms. If you do not agree to these Terms, you may not use our services. These Terms constitute a legally binding agreement between you and BuildNest Pakistan.
              </p>
            </section>

            <section id="user-accounts" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">2. User Accounts</h2>
              <p>
                You must be at least 18 years old to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and complete information when registering.
              </p>
            </section>

            <section id="property-listings" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">3. Property Listings</h2>
              <p>
                BuildNest Pakistan provides a platform for listing and discovering properties. We do not own the properties listed unless explicitly stated. Users listing properties must have the legal right to do so and must ensure all information provided is accurate and not misleading.
              </p>
            </section>

            <section id="construction-services" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">4. Construction Services</h2>
              <p>
                Our platform connects users with verified contractors and architects. While we vet our professionals, BuildNest Pakistan is not liable for disputes arising directly between clients and service providers. All contracts for construction are solely between the involved parties.
              </p>
            </section>

            <section id="payments" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">5. Payments & Fees</h2>
              <p>
                Transactions made through BuildNest Pakistan (e.g., marketplace purchases, service deposits) are processed securely. We support local payment methods including JazzCash, Easypaisa, and Bank Transfers. Applicable fees will be displayed prior to checkout. All payments are subject to local taxes in Pakistan.
              </p>
            </section>

            <section id="liability" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">6. Limitation of Liability</h2>
              <p>
                BuildNest Pakistan is provided "as is" without warranties of any kind. We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the platform.
              </p>
            </section>

            <section id="disputes" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">7. Dispute Resolution</h2>
              <p>
                Any disputes arising from these Terms or your use of BuildNest Pakistan shall be governed by the laws of Pakistan. Both parties agree to attempt amicable resolution before pursuing arbitration or litigation in the courts of Islamabad.
              </p>
            </section>

            <section id="modifications" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">8. Modifications to Terms</h2>
              <p>
                We reserve the right to modify these Terms at any time. We will notify users of significant changes via email or platform notification. Continued use of the platform after changes constitutes acceptance of the modified Terms.
              </p>
            </section>

            <div className="mt-12 p-6 bg-primary/5 rounded-xl border border-primary/20">
              <h3 className="text-lg font-semibold mb-2">Questions about our Terms?</h3>
              <p className="mb-4">If you have any questions or concerns regarding these terms, please reach out to our legal team.</p>
              <Button asChild>
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
