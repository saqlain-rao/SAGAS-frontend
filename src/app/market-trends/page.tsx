'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, MapPin, Building, Home, DollarSign, Calendar, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { PAKISTAN_CITIES } from '@/shared/constants';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface TrendData {
  city: string;
  area: string;
  type: string;
  averagePrice: number;
  priceChange: number;
  volume: number;
  trend: 'up' | 'down' | 'stable';
}

export default function MarketTrendsPage() {
  const [trends, setTrends] = useState<TrendData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('Karachi');
  const [selectedType, setSelectedType] = useState('residential');
  const [timeframe, setTimeframe] = useState('6m');

  useEffect(() => {
    fetchTrends();
  }, [selectedCity, selectedType, timeframe]);

  const fetchTrends = async () => {
    try {
      setLoading(true);
      const response = await api.get('/market-trends', {
        params: { city: selectedCity, type: selectedType, timeframe }
      });
      setTrends(response.data.data || mockTrends);
    } catch (error) {
      toast.error('Failed to load market trends');
      setTrends(mockTrends);
    } finally {
      setLoading(false);
    }
  };

  const mockTrends: TrendData[] = [
    { city: 'Karachi', area: 'DHA Phase 6', type: 'residential', averagePrice: 85000000, priceChange: 12.5, volume: 45, trend: 'up' },
    { city: 'Karachi', area: 'Clifton', type: 'residential', averagePrice: 120000000, priceChange: 8.3, volume: 32, trend: 'up' },
    { city: 'Karachi', area: 'Gulshan-e-Iqbal', type: 'residential', averagePrice: 35000000, priceChange: -2.1, volume: 67, trend: 'down' },
    { city: 'Karachi', area: 'Bahria Town', type: 'residential', averagePrice: 28000000, priceChange: 5.7, volume: 89, trend: 'up' },
    { city: 'Karachi', area: 'North Nazimabad', type: 'residential', averagePrice: 42000000, priceChange: 0.5, volume: 54, trend: 'stable' },
    { city: 'Karachi', area: 'DHA Phase 7', type: 'commercial', averagePrice: 150000000, priceChange: 15.2, volume: 23, trend: 'up' },
    { city: 'Karachi', area: 'Tariq Road', type: 'commercial', averagePrice: 95000000, priceChange: -4.3, volume: 41, trend: 'down' },
  ];

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `${(price / 10000000).toFixed(1)} Crore`;
    } else if (price >= 1000000) {
      return `${(price / 1000000).toFixed(1)} Million`;
    }
    return price.toLocaleString();
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUpRight className="h-5 w-5 text-green-500" />;
      case 'down':
        return <ArrowDownRight className="h-5 w-5 text-red-500" />;
      default:
        return <TrendingUp className="h-5 w-5 text-amber-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'down':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-amber-600 bg-amber-50 border-amber-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Property Market Trends</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Real-time property price indexes and market analysis across Pakistan
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                <Select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  options={PAKISTAN_CITIES.map(city => ({ value: city, label: city }))}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Property Type</label>
                <Select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  options={[
                    { value: 'residential', label: 'Residential' },
                    { value: 'commercial', label: 'Commercial' },
                    { value: 'plot', label: 'Plot' },
                  ]}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Timeframe</label>
                <Select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  options={[
                    { value: '1m', label: '1 Month' },
                    { value: '3m', label: '3 Months' },
                    { value: '6m', label: '6 Months' },
                    { value: '1y', label: '1 Year' },
                  ]}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={fetchTrends} variant="accent" className="w-full">
                  <Filter className="h-4 w-4 mr-2" /> Update Trends
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Average Price</p>
                  <p className="text-2xl font-bold text-slate-900">{formatPrice(45000000)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500 border border-green-500/20">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Growth Rate</p>
                  <p className="text-2xl font-bold text-green-600">+8.5%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 border border-purple-500/20">
                  <Building className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Transactions</p>
                  <p className="text-2xl font-bold text-slate-900">342</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  <Home className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Active Listings</p>
                  <p className="text-2xl font-bold text-slate-900">1,284</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trends Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-500" />
              Area-wise Price Trends - {selectedCity}
            </CardTitle>
            <CardDescription>
              Property price movements in different areas over {timeframe === '1m' ? '1 month' : timeframe === '3m' ? '3 months' : timeframe === '6m' ? '6 months' : '1 year'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-slate-200 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {trends.map((trend, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-amber-500 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-slate-100">
                        <Building className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{trend.area}</h3>
                        <p className="text-sm text-slate-500">{trend.type} • {trend.volume} transactions</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-slate-500">Avg Price</p>
                        <p className="font-bold text-slate-900">{formatPrice(trend.averagePrice)}</p>
                      </div>
                      <div className={`px-4 py-2 rounded-lg border ${getTrendColor(trend.trend)}`}>
                        <div className="flex items-center gap-2">
                          {getTrendIcon(trend.trend)}
                          <span className="font-semibold">
                            {trend.trend === 'up' ? '+' : ''}{trend.priceChange}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}