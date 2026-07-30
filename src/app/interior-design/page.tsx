'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Palette } from 'lucide-react';
import { INTERIOR_PACKAGES } from '@/shared/constants';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function InteriorDesignPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState('');
  const [message, setMessage] = useState('');

  const handleBook = async (pkg: typeof INTERIOR_PACKAGES[0]) => {
    if (!user) { router.push('/login'); return; }
    setLoading(pkg.id);
    try {
      await api.post('/interior', { packageId: pkg.id, packageName: pkg.name, price: pkg.price });
      setMessage(`Booked ${pkg.name} successfully!`);
    } catch {
      setMessage('Booking failed. Please try again.');
    } finally {
      setLoading('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="text-center mb-12">
        <Palette className="h-12 w-12 text-secondary mx-auto mb-4" />
        <h1 className="text-3xl font-bold">Interior Design</h1>
        <p className="text-muted-foreground mt-2">Transform your space with our premium interior packages</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {INTERIOR_PACKAGES.map((pkg) => (
          <Card key={pkg.id} className="hover:border-secondary transition-all">
            <CardContent className="pt-6 text-center">
              <CardTitle>{pkg.name}</CardTitle>
              <p className="text-3xl font-bold text-secondary my-4">{formatPrice(pkg.price)}</p>
              <ul className="text-sm text-muted-foreground space-y-2 mb-6 text-left">
                <li>• Free consultation</li>
                <li>• 3D visualization</li>
                <li>• Material selection</li>
                <li>• Project management</li>
              </ul>
              <Button variant="secondary" className="w-full" onClick={() => handleBook(pkg)} loading={loading === pkg.id}>
                Book Consultation
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Living Room', 'Kitchen', 'Bedroom', 'Bathroom'].map((room) => (
          <div key={room} className="relative h-48 rounded-2xl overflow-hidden">
            <img src={`https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&sig=${room}`} alt={room} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-4">
              <span className="text-white font-medium">{room}</span>
            </div>
          </div>
        ))}
      </div>
      {message && <p className="text-center mt-6 text-secondary font-medium">{message}</p>}
    </div>
  );
}
