'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Bed, Bath, Maximize, MapPin, Heart, BadgeCheck, Star, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

interface PropertyCardProps {
  property: {
    _id: string;
    title: string;
    slug?: string;
    price: number;
    city: string;
    area: string;
    bedrooms: number;
    bathrooms: number;
    areaSize: number;
    areaUnit: string;
    images: string[];
    purpose: string;
    type?: string;
    isFeatured?: boolean;
    isVerified?: boolean;
    rating?: number;
    views?: number;
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  const href = `/properties/${property.slug || property._id}`;
  const image = property.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800';

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-slate-200 hover:border-amber-500">
      <Link href={href}>
        <div className="relative h-64 overflow-hidden">
          <Image
            src={image}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge 
              text={property.purpose} 
              variant={property.purpose === 'buy' ? 'success' : property.purpose === 'rent' ? 'info' : 'default'}
              size="sm"
            />
            {property.isFeatured && (
              <Badge text="Featured" variant="warning" size="sm" />
            )}
            {property.isVerified && (
              <div className="px-2 py-1 rounded-lg bg-amber-500 text-white text-xs font-medium flex items-center gap-1">
                <BadgeCheck className="h-3 w-3" /> Verified
              </div>
            )}
          </div>
          <div className="absolute bottom-3 right-3 flex gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-black/50 text-white text-xs">
              <Eye className="h-3 w-3" />
              {property.views || 0}
            </div>
            <button className="p-2 rounded-full bg-white/90 hover:bg-white transition-colors">
              <Heart className="h-4 w-4 text-slate-700 hover:text-red-500" />
            </button>
          </div>
        </div>
        <CardContent className="space-y-3 p-5">
          <div>
            <p className="text-2xl font-black text-amber-600">{property.price.toLocaleString()} PKR</p>
            <h3 className="font-bold text-slate-900 line-clamp-1 mt-1 text-lg">{property.title}</h3>
            <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
              <MapPin className="h-4 w-4 text-amber-500" /> {property.area}, {property.city}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-600 border-t border-slate-200 pt-3">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                <Bed className="h-4 w-4 text-slate-700" /> {property.bedrooms}
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                <Bath className="h-4 w-4 text-slate-700" /> {property.bathrooms}
              </span>
            )}
            <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
              <Maximize className="h-4 w-4 text-slate-700" /> {property.areaSize.toLocaleString()} {property.areaUnit}
            </span>
          </div>
          {property.rating && (
            <div className="flex items-center gap-1 text-sm text-amber-500">
              <Star className="h-4 w-4 fill-current" />
              <span className="font-semibold">{property.rating.toFixed(1)}</span>
            </div>
          )}
        </CardContent>
      </Link>
    </Card>
  );
}
