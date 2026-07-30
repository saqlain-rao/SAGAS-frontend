'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Home, ShoppingBag, FileText } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function CheckoutSuccessPage() {
  // Generate random order number
  const orderNumber = `BN-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full bg-card rounded-2xl shadow-xl border border-border p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            delay: 0.2, 
            type: "spring", 
            stiffness: 200, 
            damping: 15 
          }}
          className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={48} />
        </motion.div>

        <h1 className="text-3xl font-bold text-foreground mb-2">Order Successful!</h1>
        <p className="text-muted-foreground mb-8">
          Thank you for your purchase. Your order has been placed and is being processed.
        </p>

        <div className="bg-muted rounded-xl p-4 mb-8 text-left">
          <p className="text-sm text-muted-foreground mb-1">Order Number</p>
          <p className="font-mono font-bold text-lg text-foreground">{orderNumber}</p>
        </div>

        <div className="flex flex-col gap-3">
          <Button asChild className="w-full gap-2">
            <Link href="/dashboard/orders">
              <FileText size={18} />
              View Order Details
            </Link>
          </Button>
          
          <Button asChild variant="outline" className="w-full gap-2">
            <Link href="/marketplace">
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
          </Button>
          
          <Button asChild variant="ghost" className="w-full gap-2 text-muted-foreground">
            <Link href="/">
              <Home size={18} />
              Back to Home
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
