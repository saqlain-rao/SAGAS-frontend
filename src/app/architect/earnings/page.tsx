'use client';

import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Download, ArrowUpRight, ArrowDownRight, CreditCard, Wallet } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const transactions = [
  { id: 'trx-1', project: 'Modern Villa - DHA', client: 'Ahmed Raza', date: 'Oct 24, 2026', amount: 150000, status: 'completed' },
  { id: 'trx-2', project: 'Commercial Plaza Plan', client: 'Ali Hassan', date: 'Oct 20, 2026', amount: 350000, status: 'completed' },
  { id: 'trx-3', project: 'Minimalist House', client: 'Fatima Ali', date: 'Oct 15, 2026', amount: 80000, status: 'pending' },
  { id: 'trx-4', project: 'Farmhouse Design', client: 'Usman Tariq', date: 'Oct 10, 2026', amount: 250000, status: 'completed' },
  { id: 'trx-5', project: 'Interior Renovation 3D', client: 'Zainab Khan', date: 'Oct 05, 2026', amount: 60000, status: 'completed' },
];

export default function EarningsPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Earnings & Payouts</h1>
          <p className="text-muted-foreground mt-1">Track your revenue and manage withdrawals.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download className="h-4 w-4" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-secondary/20 to-secondary/5 border-secondary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-secondary mb-4">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Wallet className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Available Balance</h3>
            </div>
            <p className="text-4xl font-bold">{formatCurrency(810000)}</p>
            <div className="mt-4 flex gap-2">
              <Button className="w-full bg-secondary text-white hover:bg-secondary/90">Withdraw Funds</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <TrendingUp className="h-5 w-5" />
                <h3 className="font-medium">Total Earnings</h3>
              </div>
              <span className="flex items-center text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                <ArrowUpRight className="h-3 w-3 mr-1" /> 12%
              </span>
            </div>
            <p className="text-3xl font-bold">{formatCurrency(1250000)}</p>
            <p className="text-sm text-muted-foreground mt-2">Lifetime earnings on BuildNest</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <DollarSign className="h-5 w-5" />
                <h3 className="font-medium">Pending Clearance</h3>
              </div>
            </div>
            <p className="text-3xl font-bold">{formatCurrency(80000)}</p>
            <p className="text-sm text-muted-foreground mt-2">Funds in escrow or processing</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <CardTitle className="mb-6 flex justify-between items-center">
            <span>Transaction History</span>
            <Button variant="outline" size="sm">Filter by Month</Button>
          </CardTitle>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border text-muted-foreground text-sm">
                  <th className="pb-3 font-medium">Project</th>
                  <th className="pb-3 font-medium">Client</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium text-right">Amount</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((trx) => (
                  <tr key={trx.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-4">
                      <div className="font-medium">{trx.project}</div>
                    </td>
                    <td className="py-4 text-muted-foreground">{trx.client}</td>
                    <td className="py-4 text-muted-foreground">{trx.date}</td>
                    <td className="py-4 text-right font-medium">
                      {formatCurrency(trx.amount)}
                    </td>
                    <td className="py-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${
                        trx.status === 'completed' 
                          ? 'bg-green-500/10 text-green-600' 
                          : 'bg-yellow-500/10 text-yellow-600'
                      }`}>
                        {trx.status.charAt(0).toUpperCase() + trx.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
