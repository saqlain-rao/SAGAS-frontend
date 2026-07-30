'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Bed, Bath, Maximize, MapPin, Phone, Calendar, Share2, Heart, BadgeCheck } from 'lucide-react';
import api from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';

export default function PropertyDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    api.get(`/properties/${params.id}`).then(({ data }) => setProperty(data.data)).finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <div className="p-10"><div className="h-96 rounded-2xl skeleton max-w-7xl mx-auto" /></div>;
  if (!property) return <div className="p-10 text-center">Property not found</div>;

  const images = (property.images as string[]) || [];
  const agent = property.agent as Record<string, string> | undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <Image src={images[activeImage] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800'}
              alt={property.title as string} fill className="object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)}
                  className={`relative h-20 w-28 rounded-xl overflow-hidden flex-shrink-0 border-2 ${activeImage === i ? 'border-secondary' : 'border-transparent'}`}>
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}

          <div>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold">{property.title as string}</h1>
                <p className="text-muted-foreground flex items-center gap-1 mt-2">
                  <MapPin className="h-4 w-4" /> {property.area as string}, {property.city as string}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><Share2 className="h-4 w-4" /></Button>
                <Button variant="outline" size="sm"><Heart className="h-4 w-4" /></Button>
              </div>
            </div>
            <p className="text-3xl font-bold text-secondary mt-4">{formatPrice(property.price as number)}</p>
            <div className="flex gap-6 mt-4 text-muted-foreground">
              {(property.bedrooms as number) > 0 && <span className="flex items-center gap-1"><Bed className="h-5 w-5" /> {(property.bedrooms as number)} Beds</span>}
              {(property.bathrooms as number) > 0 && <span className="flex items-center gap-1"><Bath className="h-5 w-5" /> {(property.bathrooms as number)} Baths</span>}
              <span className="flex items-center gap-1"><Maximize className="h-5 w-5" /> {(property.areaSize as number)?.toLocaleString()} {property.areaUnit as string}</span>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-muted-foreground leading-relaxed">{property.description as string}</p>
          </div>

          {(property.amenities as string[])?.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-3">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {(property.amenities as string[]).map((a) => (
                  <span key={a} className="px-3 py-1.5 rounded-lg bg-muted text-sm">{a}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              {Boolean(property.isVerified) && (
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  <BadgeCheck className="h-5 w-5" /> Verified Property
                </div>
              )}
              {agent && (
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                    {agent.name?.[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{agent.name}</p>
                    <p className="text-sm text-muted-foreground">Property Agent</p>
                  </div>
                </div>
              )}
              <Button variant="secondary" className="w-full"><Phone className="h-4 w-4 mr-2" /> Contact Agent</Button>
              <Button variant="outline" className="w-full"><Calendar className="h-4 w-4 mr-2" /> Schedule Visit</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
