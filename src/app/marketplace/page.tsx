'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, Plus, Filter } from 'lucide-react';
import { VENDOR_CATEGORIES, BRAND_DATA } from '@/shared/constants';
import api from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';

export default function MarketplacePage() {
  const { user } = useAuth();
  const [products, setProducts] = useState<{ _id: string; name: string; price: number; unit: string; category: string; brand?: string; images: string[]; vendor?: { shopName: string } }[]>([]);
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [showFilters, setShowFilters] = useState(true); // Show filters by default

  const availableBrands = category ? BRAND_DATA[category as keyof typeof BRAND_DATA] || [] : [];

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (brand) params.set('brand', brand);
    api.get(`/products${params.toString() ? `?${params.toString()}` : ''}`).then(({ data }) => setProducts(data.data || []));
    if (user) api.get('/cart').then(({ data }) => setCartCount(data.data?.items?.length || 0));
  }, [category, brand, user]);

  const addToCart = async (productId: string) => {
    if (!user) return;
    await api.post('/cart', { productId, quantity: 1 });
    setCartCount((c) => c + 1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Material Marketplace</h1>
          <p className="text-muted-foreground mt-1">Quality building materials from verified vendors</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <Filter className="h-4 w-4 mr-2" /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
          {user && (
            <Button variant="outline"><ShoppingCart className="h-4 w-4 mr-2" /> Cart ({cartCount})</Button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => { setCategory(''); setBrand(''); }} className={`px-4 py-2 rounded-xl text-sm font-medium ${!category ? 'bg-secondary text-white' : 'bg-muted'}`}>All</button>
        {VENDOR_CATEGORIES.map((c) => (
          <button key={c} onClick={() => { setCategory(c); setBrand(''); }} className={`px-4 py-2 rounded-xl text-sm font-medium ${category === c ? 'bg-secondary text-white' : 'bg-muted'}`}>{c}</button>
        ))}
      </div>

      {/* Brands Filter */}
      {showFilters && category && availableBrands.length > 0 && (
        <div className="mb-6 p-4 bg-muted rounded-xl">
          <h3 className="font-semibold mb-3">Brands - {category}</h3>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setBrand('')} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${!brand ? 'bg-secondary text-white' : 'bg-white'}`}>All Brands</button>
            {availableBrands.map((b) => (
              <button key={b} onClick={() => setBrand(b)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${brand === b ? 'bg-secondary text-white' : 'bg-white'}`}>{b}</button>
            ))}
          </div>
        </div>
      )}

      {/* Active Filters */}
      {(category || brand) && (
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {category && (
            <span className="px-3 py-1 bg-secondary text-white rounded-full text-xs flex items-center gap-1">
              {category}
              <button onClick={() => { setCategory(''); setBrand(''); }} className="hover:text-slate-200">×</button>
            </span>
          )}
          {brand && (
            <span className="px-3 py-1 bg-secondary text-white rounded-full text-xs flex items-center gap-1">
              {brand}
              <button onClick={() => setBrand('')} className="hover:text-slate-200">×</button>
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <Card key={p._id} className="overflow-hidden">
            <div className="relative h-40">
              <Image src={p.images?.[0] || 'https://images.unsplash.com/photo-1589939705383-27f37c4c4ef1?w=400'} alt={p.name} fill className="object-cover" />
            </div>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground">{p.vendor?.shopName}</p>
              <h3 className="font-semibold line-clamp-1 mt-1">{p.name}</h3>
              {p.brand && <p className="text-xs text-secondary mt-1">{p.brand}</p>}
              <p className="text-lg font-bold text-secondary mt-2">{formatPrice(p.price)}<span className="text-sm font-normal text-muted-foreground">/{p.unit}</span></p>
              {user && (
                <Button variant="secondary" size="sm" className="w-full mt-3" onClick={() => addToCart(p._id)}>
                  <Plus className="h-4 w-4 mr-1" /> Add to Cart
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
