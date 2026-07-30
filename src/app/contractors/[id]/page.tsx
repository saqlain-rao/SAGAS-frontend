'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Star, MapPin } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';

export default function ContractorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [data, setData] = useState<{ contractor: Record<string, unknown>; reviews: Record<string, unknown>[] } | null>(null);

  useEffect(() => {
    api.get(`/contractors/${params.id}`).then(({ data }) => setData(data.data));
  }, [params.id]);

  const handleBook = async () => {
    if (!user) { router.push('/login'); return; }
    await api.post('/contractors/book', {
      contractor: params.id,
      serviceDescription: 'General service request',
      scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    });
    alert('Booking submitted!');
  };

  if (!data) return <div className="p-10 text-center">Loading...</div>;
  const c = data.contractor;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <Card>
        <CardContent className="pt-6">
          <h1 className="text-2xl font-bold">{c.companyName as string}</h1>
          <p className="text-muted-foreground capitalize mt-1">{(c.category as string).replace('_', ' ')} • {c.experience as number} years</p>
          <div className="flex items-center gap-2 mt-2">
            <Star className="h-5 w-5 fill-accent text-accent" />
            <span className="font-semibold">{(c.rating as number).toFixed(1)}</span>
            <span className="text-muted-foreground">({c.reviewCount as number} reviews)</span>
          </div>
          <p className="flex items-center gap-1 mt-2 text-muted-foreground"><MapPin className="h-4 w-4" /> {c.city as string}</p>
          <p className="mt-4 text-muted-foreground">{c.description as string}</p>
          <Button variant="secondary" className="mt-6" onClick={handleBook}>Book Contractor</Button>
        </CardContent>
      </Card>

      {data.reviews.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Reviews</h2>
          <div className="space-y-4">
            {data.reviews.map((r: Record<string, unknown>) => (
              <Card key={r._id as string}>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{(r.user as Record<string, string>)?.name}</span>
                    <span className="text-accent">{'★'.repeat(r.rating as number)}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{r.comment as string}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
