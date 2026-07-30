'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Hammer, Map, Palette, Users, ShoppingBag, Calculator } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';

const services = [
  { icon: Hammer, title: 'Construction', desc: 'Grey structure to turnkey luxury projects', href: '/construction', color: 'bg-blue-500' },
  { icon: Map, title: 'House Map', desc: 'Custom 2D & 3D floor plans by architects', href: '/house-map', color: 'bg-emerald-500' },
  { icon: Palette, title: 'Interior Design', desc: 'Premium interior packages & consultation', href: '/interior-design', color: 'bg-purple-500' },
  { icon: Users, title: 'Contractors', desc: 'Verified electricians, plumbers & engineers', href: '/contractors', color: 'bg-orange-500' },
  { icon: ShoppingBag, title: 'Marketplace', desc: 'Building materials & furniture', href: '/marketplace', color: 'bg-rose-500' },
  { icon: Calculator, title: 'Cost Calculator', desc: 'Estimate construction & material costs', href: '/construction#calculator', color: 'bg-teal-500' },
];

export function ServicesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary dark:text-white">Our Services</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Complete real estate and construction solutions under one roof</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, href, color }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} viewport={{ once: true }}>
              <Link href={href}>
                <Card className="h-full hover:border-secondary transition-all group cursor-pointer">
                  <CardContent className="pt-6">
                    <div className={`inline-flex p-3 rounded-xl ${color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{title}</CardTitle>
                    <p className="text-muted-foreground mt-2 text-sm">{desc}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
