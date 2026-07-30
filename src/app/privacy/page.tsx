import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Privacy Policy | BuildNest Pakistan',
  description: 'Privacy policy for BuildNest Pakistan, detailing how we handle your data.',
};

export default function PrivacyPage() {
  const lastUpdated = "July 1, 2026";

  return (
    <div className="container mx-auto px-4 py-12 md:py-16 max-w-7xl">
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-1/4 hidden lg:block">
          <div className="sticky top-24 bg-card rounded-xl shadow-sm border border-border p-6">
            <h3 className="font-semibold text-lg mb-4 text-foreground">Table of Contents</h3>
            <nav className="space-y-3 text-sm text-muted-foreground">
              <a href="#information-we-collect" className="block hover:text-primary transition-colors">Information We Collect</a>
              <a href="#how-we-use" className="block hover:text-primary transition-colors">How We Use Your Data</a>
              <a href="#data-security" className="block hover:text-primary transition-colors">Data Security</a>
              <a href="#cookies" className="block hover:text-primary transition-colors">Cookies Policy</a>
              <a href="#third-party" className="block hover:text-primary transition-colors">Third Party Services</a>
              <a href="#your-rights" className="block hover:text-primary transition-colors">Your Rights</a>
              <a href="#contact" className="block hover:text-primary transition-colors">Contact Us</a>
            </nav>
          </div>
        </div>

        <div className="lg:w-3/4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-muted-foreground">
            <p className="lead text-lg">
              At BuildNest Pakistan, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <section id="information-we-collect" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">1. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways. The information we may collect includes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number.</li>
                <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, and your access times.</li>
                <li><strong>Financial Data:</strong> Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) or JazzCash/Easypaisa details that we may collect when you purchase, order, return, exchange, or request information about our services.</li>
              </ul>
            </section>

            <section id="how-we-use" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">2. How We Use Your Data</h2>
              <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Create and manage your account.</li>
                <li>Process your transactions and send related information, including purchase confirmations and invoices.</li>
                <li>Fulfill and manage purchases, orders, payments, and other transactions related to the platform.</li>
                <li>Improve our website and services.</li>
                <li>Send you technical notices, updates, security alerts, and support and administrative messages.</li>
              </ul>
            </section>

            <section id="data-security" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">3. Data Security</h2>
              <p>
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
              </p>
            </section>

            <section id="cookies" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">4. Cookies Policy</h2>
              <p>
                We may use cookies, web beacons, tracking pixels, and other tracking technologies on our platform to help customize and improve your experience. When you access the platform, your personal information is not collected through the use of tracking technology.
              </p>
            </section>

            <section id="third-party" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">5. Third Party Services</h2>
              <p>
                The platform may contain links to third-party websites and applications of interest, including advertisements and external services, that are not affiliated with us. Once you have used these links to leave the platform, any information you provide to these third parties is not covered by this Privacy Policy.
              </p>
            </section>

            <section id="your-rights" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">6. Your Rights</h2>
              <p>
                If you reside in Pakistan, you have certain rights regarding your personal information under local laws. You may:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Request access to your personal data.</li>
                <li>Request correction of incomplete or inaccurate data.</li>
                <li>Request deletion of your personal data.</li>
                <li>Object to the processing of your data.</li>
              </ul>
            </section>

            <section id="contact" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl mb-4">7. Contact Us</h2>
              <p>If you have questions or comments about this Privacy Policy, please contact us at:</p>
              <div className="bg-muted p-4 rounded-lg mt-4">
                <p>BuildNest Pakistan</p>
                <p>Blue Area, Islamabad, Pakistan</p>
                <p>Email: privacy@buildnest.pk</p>
                <p>Phone: +92 51 1234567</p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
