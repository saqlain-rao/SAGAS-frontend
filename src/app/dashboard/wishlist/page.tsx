'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';

export default function WishlistPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    else if (user) api.get('/properties/wishlist/mine').then(({ data }) => setProperties(data.data || []));
  }, [user, loading, router]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="text-2xl font-bold mb-6">My Wishlist</h1>
      {properties.length === 0 ? (
        <p className="text-muted-foreground">No saved properties yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((p: { _id: string }) => <PropertyCard key={p._id} property={p as never} />)}
        </div>
      )}
    </div>
  );
}
