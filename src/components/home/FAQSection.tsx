'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import api from '@/lib/api';

export function FAQSection() {
  const [faqs, setFaqs] = useState<{ _id: string; question: string; answer: string }[]>([]);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    api.get('/faqs').then(({ data }) => setFaqs(data.data || []));
  }, []);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary dark:text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <motion.div key={faq._id} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="border border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === faq._id ? null : faq._id)}
                className="w-full flex items-center justify-between p-5 text-left font-medium hover:bg-muted/50 transition-colors"
              >
                {faq.question}
                <ChevronDown className={`h-5 w-5 transition-transform ${open === faq._id ? 'rotate-180' : ''}`} />
              </button>
              {open === faq._id && (
                <div className="px-5 pb-5 text-muted-foreground">{faq.answer}</div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
