'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, Building, Truck, Hammer, Map, Sparkles, ShieldCheck, TrendingUp, Users, Building2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { PAKISTAN_CITIES } from '@/shared/constants';

const tabs = [
  { key: 'buy', label: 'Buy Property', icon: Home, route: '/properties?purpose=buy' },
  { key: 'rent', label: 'Rent Property', icon: Building, route: '/properties?purpose=rent' },
  { key: 'construction', label: 'Construction', icon: Hammer, route: '/construction' },
  { key: 'machinery', label: 'Machinery', icon: Truck, route: '/machinery' },
  { key: 'house-maps', label: 'House Maps', icon: Map, route: '/house-maps' },
];

export function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('buy');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (activeTab === 'buy' || activeTab === 'rent') params.set('purpose', activeTab);
    if (type) params.set('type', type);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);

    if (activeTab === 'construction') {
      router.push('/construction');
    } else if (activeTab === 'machinery') {
      router.push(`/machinery?${city ? `city=${city}` : ''}`);
    } else if (activeTab === 'house-maps') {
      router.push('/house-maps');
    } else {
      router.push(`/properties?${params.toString()}`);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-blue-500/5" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)`,
            backgroundSize: '30px 30px'
          }} />
        </div>
      </div>
      
      {/* Hero Image with Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-slate-950/70" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Building2 className="h-32 w-32 text-amber-400 animate-pulse" />
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <Home className="h-24 w-24 text-blue-400 animate-pulse" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 w-full z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" /> Pakistan's #1 Construction & Real Estate Platform
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-tight mb-6">
            Find • Build • <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">Design</span>
          </h1>
          <p className="text-xl text-slate-200 mb-10 max-w-3xl font-medium leading-relaxed">
            Premium real estate listings, expert construction services, heavy machinery rentals, and professional floor plans — all in one powerful platform.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-green-400" />
              <span className="text-sm text-slate-300">Verified Listings</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-slate-300">Growth Focused</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-amber-400" />
              <span className="text-sm text-slate-300">Expert Network</span>
            </div>
          </div>
        </motion.div>

        {/* Premium Multi-Tab Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-3xl border border-white/30 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-6xl"
        >
          <div className="flex overflow-x-auto no-scrollbar gap-2 mb-6 pb-2 border-b border-white/20">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30 border border-amber-400/40'
                      : 'text-slate-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/20'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2 ml-1 uppercase tracking-wide">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-2xl border border-white/30 bg-white/10 text-white px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all backdrop-blur-sm"
              >
                <option value="">All Pakistan Cities</option>
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2 ml-1 uppercase tracking-wide">Category</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-2xl border border-white/30 bg-white/10 text-white px-4 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none transition-all backdrop-blur-sm"
              >
                <option value="">All Property Types</option>
                <option value="residential">Residential House</option>
                <option value="flat">Flats & Apartments</option>
                <option value="commercial">Commercial Office & Shop</option>
                <option value="plot">Plot & Land</option>
                <option value="luxury_home">Luxury Villa</option>
                <option value="farm_house">Farm House</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2 ml-1 uppercase tracking-wide">Budget (PKR)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min Price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-1/2 rounded-2xl border border-white/30 bg-white/10 text-white px-3 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none backdrop-blur-sm"
                />
                <input
                  type="number"
                  placeholder="Max Price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-1/2 rounded-2xl border border-white/30 bg-white/10 text-white px-3 py-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none backdrop-blur-sm"
                />
              </div>
            </div>

            <div className="flex items-end">
              <Button
                onClick={handleSearch}
                variant="accent"
                className="w-full font-bold py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg shadow-amber-900/40 hover:shadow-amber-600/50 hover:from-amber-600 hover:to-orange-600 transition-all flex items-center justify-center gap-2"
              >
                <Search className="h-5 w-5" /> Search Now
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
        >
          {[
            { icon: Building2, label: '50,000+ Properties', value: 'Properties' },
            { icon: Users, label: '10,000+ Verified Agents', value: 'Agents' },
            { icon: Hammer, label: '5,000+ Contractors', value: 'Contractors' },
            { icon: TrendingUp, label: '98% Satisfaction', value: 'Satisfaction' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={value} className="flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{label}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">{value}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Feature Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap gap-6 mt-10 text-slate-300"
        >
          {[
            { icon: ShieldCheck, label: '100% Verified Listings' },
            { icon: Building, label: 'Turnkey Construction Packages' },
            { icon: MapPin, label: 'All Pakistan Major Cities Covered' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm font-semibold">
              <div className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Icon className="h-4 w-4" />
              </div>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
