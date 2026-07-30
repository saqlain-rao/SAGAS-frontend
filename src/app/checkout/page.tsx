'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Building, Lock, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

// Dummy context check since we might not have the actual hook implementation here
// We'll simulate authentication state for the checkout
const useAuthMock = () => {
  return { isAuthenticated: true, user: { name: 'User' } };
};

export default function CheckoutPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthMock(); // Replace with actual useAuth()
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [subtotal, setSubtotal] = useState(15000);
  const tax = subtotal * 0.16; // 16% GST
  const total = subtotal + tax;

  useEffect(() => {
    // Auth Guard
    if (!isAuthenticated) {
      router.push('/login?redirect=/checkout');
    }
  }, [isAuthenticated, router]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      router.push('/checkout/success');
    }, 2000);
  };

  if (!isAuthenticated) return null; // Prevent flash before redirect

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Form & Payment */}
          <div className="lg:w-2/3 space-y-8">
            
            {/* Billing Details */}
            <Card>
              <CardHeader>
                <CardTitle>Billing Address</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">First Name</label>
                      <Input placeholder="Ali" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Last Name</label>
                      <Input placeholder="Khan" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Address</label>
                    <Input placeholder="House 123, Street 4, Sector F-8" required />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">City</label>
                      <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                        <option>Islamabad</option>
                        <option>Lahore</option>
                        <option>Karachi</option>
                        <option>Rawalpindi</option>
                        <option>Peshawar</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Postal Code</label>
                      <Input placeholder="44000" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input placeholder="0300 1234567" required />
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>Payment Method</span>
                  <Lock size={16} className="text-muted-foreground" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Tabs */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'card' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'}`}
                    >
                      <CreditCard size={24} />
                      <span className="text-xs font-medium">Card</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('jazzcash')}
                      className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'jazzcash' ? 'border-[#ff0000] bg-[#ff0000]/5 text-[#ff0000]' : 'border-border hover:bg-muted'}`}
                    >
                      <Smartphone size={24} />
                      <span className="text-xs font-medium">JazzCash</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('easypaisa')}
                      className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'easypaisa' ? 'border-[#00a859] bg-[#00a859]/5 text-[#00a859]' : 'border-border hover:bg-muted'}`}
                    >
                      <Smartphone size={24} />
                      <span className="text-xs font-medium">Easypaisa</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('bank')}
                      className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-colors ${paymentMethod === 'bank' ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:bg-muted'}`}
                    >
                      <Building size={24} />
                      <span className="text-xs font-medium">Bank</span>
                    </button>
                  </div>

                  {/* Payment Forms */}
                  <div className="mt-6">
                    <AnimatePresence mode="wait">
                      {paymentMethod === 'card' && (
                        <motion.div 
                          key="card"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Card Number</label>
                            <Input placeholder="0000 0000 0000 0000" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Expiry</label>
                              <Input placeholder="MM/YY" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">CVV</label>
                              <Input placeholder="123" type="password" />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'jazzcash' && (
                        <motion.div 
                          key="jazzcash"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-900/50 flex gap-3 text-yellow-800 dark:text-yellow-200 mb-4">
                            <AlertCircle className="shrink-0 mt-0.5" size={18} />
                            <p className="text-sm">Please ensure your JazzCash account has sufficient balance and is active.</p>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">JazzCash Mobile Number</label>
                            <Input placeholder="0300 1234567" />
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'easypaisa' && (
                        <motion.div 
                          key="easypaisa"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                           <div className="space-y-2">
                            <label className="text-sm font-medium">Easypaisa Mobile Number</label>
                            <Input placeholder="0345 1234567" />
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'bank' && (
                        <motion.div 
                          key="bank"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="space-y-4"
                        >
                          <p className="text-sm text-muted-foreground mb-4">Please transfer the total amount to any of the following bank accounts. Your order will be processed once funds clear.</p>
                          
                          <div className="p-4 border rounded-lg bg-card">
                            <p className="font-bold">Habib Bank Limited (HBL)</p>
                            <p className="text-sm font-mono mt-1">Account: 0123 4567 8910 11</p>
                            <p className="text-sm">Title: BuildNest Pakistan</p>
                          </div>
                          
                          <div className="p-4 border rounded-lg bg-card">
                            <p className="font-bold">Meezan Bank</p>
                            <p className="text-sm font-mono mt-1">Account: 0123 4567 8910 11</p>
                            <p className="text-sm">Title: BuildNest Pakistan</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:w-1/3">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                
                {/* Dummy Cart Items */}
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Architectural Consultation x 1</span>
                    <span className="font-medium">Rs 15,000</span>
                  </div>
                </div>
                
                <div className="h-px bg-border"></div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">Rs {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">GST (16%)</span>
                    <span className="font-medium">Rs {tax.toLocaleString()}</span>
                  </div>
                </div>

                <div className="h-px bg-border"></div>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-primary">Rs {total.toLocaleString()}</span>
                </div>

                <Button 
                  className="w-full h-12 text-lg mt-6" 
                  onClick={handlePlaceOrder}
                  disabled={loading}
                >
                  {loading ? (
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    `Pay Rs ${total.toLocaleString()}`
                  )}
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                  <Lock size={12} />
                  <span>Secure 256-bit SSL Encryption</span>
                </div>

              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
