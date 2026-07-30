'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { formatDate } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/Card';
import { Calendar, MapPin, Clock, User, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/api';

interface Booking {
  _id: string;
  type: string;
  status: string;
  date: string;
  createdAt: string;
  property?: { title: string; city: string };
  contractor?: { company: string; category: string };
  interior?: { packageName: string };
  notes?: string;
}

const statusColors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  confirmed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const mockBookings: Booking[] = [
  {
    _id: '1', type: 'Property Visit', status: 'confirmed',
    date: new Date(Date.now() + 86400000 * 3).toISOString(), createdAt: new Date().toISOString(),
    property: { title: 'Luxury Villa DHA Phase 6', city: 'Lahore' },
  },
  {
    _id: '2', type: 'Contractor', status: 'pending',
    date: new Date(Date.now() + 86400000 * 5).toISOString(), createdAt: new Date().toISOString(),
    contractor: { company: 'Ahmed Electrical Services', category: 'Electrician' },
  },
  {
    _id: '3', type: 'Interior Consultation', status: 'completed',
    date: new Date(Date.now() - 86400000 * 2).toISOString(), createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    interior: { packageName: 'Premium Interior Package' },
  },
];

export default function BookingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    else if (user) {
      api.get('/interior').then(({ data }) => {
        const apiBookings = data.data || [];
        setBookings(apiBookings.length > 0 ? apiBookings : mockBookings);
      }).catch(() => setBookings(mockBookings));
    }
  }, [user, loading, router]);

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  const getBookingTitle = (b: Booking) => {
    if (b.property) return b.property.title;
    if (b.contractor) return b.contractor.company;
    if (b.interior) return b.interior.packageName;
    return b.type || 'Booking';
  };

  const getBookingSubtitle = (b: Booking) => {
    if (b.property) return b.property.city;
    if (b.contractor) return b.contractor.category;
    return b.type;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <div className="flex gap-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                filter === s ? 'bg-secondary text-white' : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No bookings found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((b, i) => (
            <motion.div key={b._id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-secondary/10">
                        <Calendar className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <p className="font-semibold">{getBookingTitle(b)}</p>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{getBookingSubtitle(b)}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{formatDate(b.date || b.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize ${
                        statusColors[b.status] || 'bg-muted'
                      }`}>
                        {b.status}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
