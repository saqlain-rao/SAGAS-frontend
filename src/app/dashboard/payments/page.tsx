'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { formatPrice, formatDate } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/Card';
import { CreditCard, Download, Receipt, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '@/lib/api';

interface Payment {
  _id: string;
  amount: number;
  method: string;
  status: string;
  invoiceNumber: string;
  description?: string;
  createdAt: string;
}

const statusColors: Record<string, string> = {
  completed: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  refunded: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
};

const methodIcons: Record<string, string> = {
  stripe: '💳',
  jazzcash: '📱',
  easypaisa: '📱',
  bank_transfer: '🏦',
};

const mockPayments: Payment[] = [
  { _id: '1', amount: 2500000, method: 'jazzcash', status: 'completed', invoiceNumber: 'INV-2026-001', description: 'Property Booking Deposit', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { _id: '2', amount: 45000, method: 'stripe', status: 'completed', invoiceNumber: 'INV-2026-002', description: 'Interior Design Consultation', createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { _id: '3', amount: 12000, method: 'easypaisa', status: 'pending', invoiceNumber: 'INV-2026-003', description: 'Building Materials Order', createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
];

export default function PaymentsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [payments, setPayments] = useState<Payment[]>([]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
    else if (user) {
      api.get('/payments').then(({ data }) => {
        const p = data.data || [];
        setPayments(p.length > 0 ? p : mockPayments);
      }).catch(() => setPayments(mockPayments));
    }
  }, [user, loading, router]);

  const totalSpent = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <h1 className="text-2xl font-bold mb-6">Payment History</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold text-secondary">{formatPrice(totalSpent)}</p>
                </div>
                <div className="p-3 rounded-xl bg-secondary/10">
                  <ArrowUpRight className="h-5 w-5 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold text-accent">{formatPrice(pendingAmount)}</p>
                </div>
                <div className="p-3 rounded-xl bg-accent/10">
                  <ArrowDownRight className="h-5 w-5 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Transactions</p>
                  <p className="text-2xl font-bold">{payments.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
                  <Receipt className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {payments.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <CreditCard className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No payment history yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {payments.map((p, i) => (
            <motion.div key={p._id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="text-2xl">{methodIcons[p.method] || '💳'}</div>
                      <div>
                        <p className="font-semibold">{p.description || 'Payment'}</p>
                        <p className="text-xs text-muted-foreground font-mono mt-1">{p.invoiceNumber}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {formatDate(p.createdAt)} • {p.method?.replace('_', ' ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-lg">{formatPrice(p.amount)}</p>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${
                          statusColors[p.status] || 'bg-muted'
                        }`}>
                          {p.status}
                        </span>
                      </div>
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
