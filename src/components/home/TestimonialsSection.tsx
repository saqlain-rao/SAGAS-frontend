'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import api from '@/lib/api';
import { Card, CardContent } from '@/components/ui/Card';

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<{ _id: string; name: string; role: string; content: string; rating: number }[]>([]);

  useEffect(() => {
    api.get('/testimonials').then(({ data }) => setTestimonials(data.data || []));
  }, []);

  return (
    <section className="py-20 bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">What Our Clients Say</h2>
          <p className="text-white/70 mt-2">Trusted by thousands across Pakistan</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
              <Card className="bg-white/10 border-white/10 text-white h-full">
                <CardContent className="pt-6">
                  <Quote className="h-8 w-8 text-accent mb-4" />
                  <p className="text-white/90 mb-4">{t.content}</p>
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-white/60">{t.role}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
