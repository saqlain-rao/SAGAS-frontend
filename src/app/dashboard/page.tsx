'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Heart, ShoppingBag, Calendar, CreditCard, Bell, MessageSquare, HelpCircle, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import api from '@/lib/api';

const menuItems = [
  { href: '/dashboard', label: 'Overview', icon: User },
  { href: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/dashboard/bookings', label: 'Bookings', icon: Calendar },
  { href: '/dashboard/payments', label: 'Payments', icon: CreditCard },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { href: '/dashboard/support', label: 'Support', icon: HelpCircle },
];

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({ wishlist: 0, orders: 0, bookings: 0 });

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      Promise.all([
        api.get('/properties/wishlist/mine').catch(() => ({ data: { data: [] } })),
        api.get('/orders').catch(() => ({ data: { data: [] } })),
        api.get('/interior').catch(() => ({ data: { data: [] } })),
      ]).then(([w, o, b]) => {
        setStats({
          wishlist: w.data.data?.length || 0,
          orders: o.data.data?.length || 0,
          bookings: b.data.data?.length || 0,
        });
      });
    }
  }, [user]);

  if (loading || !user) return <div className="p-10 text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 space-y-1">
          <div className="p-4 mb-4">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded-lg bg-secondary/10 text-secondary text-xs capitalize">{user.role}</span>
          </div>
          {menuItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition-colors">
              <Icon className="h-5 w-5 text-secondary" />{label}
            </Link>
          ))}
          <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 w-full">
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </aside>

        <div className="flex-1 space-y-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Saved Properties', value: stats.wishlist, href: '/dashboard/wishlist' },
              { label: 'Orders', value: stats.orders, href: '/dashboard/orders' },
              { label: 'Bookings', value: stats.bookings, href: '/dashboard/bookings' },
            ].map(({ label, value, href }) => (
              <Link key={label} href={href}>
                <Card className="hover:border-secondary transition-colors">
                  <CardContent className="pt-6">
                    <p className="text-3xl font-bold text-secondary">{value}</p>
                    <p className="text-muted-foreground mt-1">{label}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <Card>
            <CardContent className="pt-6">
              <CardTitle>Quick Actions</CardTitle>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {[
                  { href: '/properties', label: 'Browse Properties' },
                  { href: '/construction', label: 'Start Construction' },
                  { href: '/house-map', label: 'Request House Map' },
                  { href: '/marketplace', label: 'Shop Materials' },
                ].map(({ href, label }) => (
                  <Link key={href} href={href} className="p-4 rounded-xl border border-border hover:border-secondary text-center text-sm font-medium transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
