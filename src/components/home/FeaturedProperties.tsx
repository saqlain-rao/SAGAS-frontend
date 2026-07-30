'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import api from '@/lib/api';
import { PropertyCard } from '@/components/property/PropertyCard';
import Button from '@/components/ui/Button';
import Skeleton from '@/components/ui/Skeleton';

export function FeaturedProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/properties/featured').then(({ data }) => setProperties(data.data || [])).finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                <Star className="h-5 w-5" />
              </div>
              <h2 className="text-3xl font-black text-slate-900">Featured Properties</h2>
            </div>
            <p className="text-slate-600 mt-2">Handpicked premium listings across Pakistan</p>
          </div>
          <Link href="/properties">
            <Button variant="outline" className="border-amber-500 text-amber-600 hover:bg-amber-50">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96">
                <Skeleton height={384} variant="rectangular" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property: { _id: string }, i: number) => (
              <motion.div 
                key={property._id} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1 }} 
                viewport={{ once: true }}
              >
                <PropertyCard property={property as never} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
