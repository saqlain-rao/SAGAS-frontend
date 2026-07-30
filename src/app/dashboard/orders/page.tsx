'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { formatPrice, formatDate } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/Card';
import api from '@/lib/api';

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<{ _id: string; totalAmount: number; status: string; createdAt: string; vendor?: { shopName: string } }[]>([]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    else if (user) api.get('/orders').then(({ data }) => setOrders(data.data || []));
  }, [user, loading, router]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-muted-foreground">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <Card key={o._id}>
              <CardContent className="pt-6 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{o.vendor?.shopName || 'Order'}</p>
                  <p className="text-sm text-muted-foreground">{formatDate(o.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-secondary">{formatPrice(o.totalAmount)}</p>
                  <span className="text-xs capitalize px-2 py-1 rounded-lg bg-muted">{o.status}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
