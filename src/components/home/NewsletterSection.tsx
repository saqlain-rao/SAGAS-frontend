'use client';

import { useState } from 'react';
import { Mail } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/newsletter', { email });
      setMessage('Subscribed successfully!');
      setEmail('');
    } catch {
      setMessage('Subscription failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-secondary">
      <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
        <Mail className="h-10 w-10 text-white mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">Stay Updated</h2>
        <p className="text-white/80 mb-6">Get the latest property listings and construction insights</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-white"
          />
          <Button type="submit" variant="accent" loading={loading}>Subscribe</Button>
        </form>
        {message && <p className="text-white mt-3 text-sm">{message}</p>}
      </div>
    </section>
  );
}
