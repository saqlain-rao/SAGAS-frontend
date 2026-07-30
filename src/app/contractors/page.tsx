'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';
import api from '@/lib/api';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ContractorsPage() {
  const [contractors, setContractors] = useState<{ _id: string; companyName: string; category: string; city: string; rating: number; reviewCount: number; experience: number; description: string }[]>([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = category ? `?category=${category}` : '';
    api.get(`/contractors${params}`).then(({ data }) => setContractors(data.data || [])).finally(() => setLoading(false));
  }, [category]);

  const categories = ['electrician', 'plumber', 'painter', 'carpenter', 'tile_expert', 'civil_engineer', 'architect'];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="text-3xl font-bold mb-2">Contractor Marketplace</h1>
      <p className="text-muted-foreground mb-8">Find verified contractors for your project</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setCategory('')} className={`px-4 py-2 rounded-xl text-sm font-medium ${!category ? 'bg-secondary text-white' : 'bg-muted'}`}>All</button>
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-xl text-sm font-medium capitalize ${category === c ? 'bg-secondary text-white' : 'bg-muted'}`}>
            {c.replace('_', ' ')}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{[1, 2, 3, 4].map((i) => <div key={i} className="h-48 rounded-2xl skeleton" />)}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contractors.map((c) => (
            <Card key={c._id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{c.companyName}</CardTitle>
                    <p className="text-sm text-muted-foreground capitalize mt-1">{c.category.replace('_', ' ')} • {c.experience} yrs exp</p>
                  </div>
                  <div className="flex items-center gap-1 text-accent">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-semibold">{c.rating.toFixed(1)}</span>
                    <span className="text-muted-foreground text-sm">({c.reviewCount})</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{c.description}</p>
                <p className="text-sm flex items-center gap-1 mt-2 text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {c.city}</p>
                <Link href={`/contractors/${c._id}`}>
                  <Button variant="outline" className="mt-4 w-full">View Profile & Book</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
