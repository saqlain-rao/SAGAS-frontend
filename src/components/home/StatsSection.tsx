'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '5000+', label: 'Properties Listed' },
  { value: '200+', label: 'Construction Projects' },
  { value: '150+', label: 'Verified Contractors' },
  { value: '50+', label: 'Cities Covered' },
];

export function StatsSection() {
  return (
    <section className="py-16 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-4xl font-bold text-secondary">{value}</p>
              <p className="text-muted-foreground mt-1">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
