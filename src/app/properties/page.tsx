'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, MapPin, Home, Building, DollarSign, TrendingUp, ChevronDown, Filter, Map, Navigation, X } from 'lucide-react';
import { PropertyCard } from '@/components/property/PropertyCard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { Card, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Skeleton from '@/components/ui/Skeleton';
import { PAKISTAN_CITIES } from '@/shared/constants';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filters, setFilters] = useState({
    city: '',
    type: '',
    purpose: 'buy',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    areaSize: '',
    radius: '',
    featured: false,
    verified: false,
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get('/properties', { params: filters });
      setProperties(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchProperties();
  };

  const handleFilterChange = (key: string, value: string | boolean) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'grid' ? 'list' : 'grid');
  };

  const clearFilters = () => {
    setFilters({
      city: '',
      type: '',
      purpose: 'buy',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      areaSize: '',
      radius: '',
      featured: false,
      verified: false,
    });
    fetchProperties();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Find Your Dream Property
            </h1>
            <p className="text-slate-300 text-lg">
              Search from thousands of verified listings across Pakistan
            </p>
          </motion.div>

          {/* Advanced Search Bar */}
          <Card className="bg-white/10 backdrop-blur-xl border-white/20">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">City</label>
                  <Select
                    value={filters.city}
                    onChange={(e) => handleFilterChange('city', e.target.value)}
                    options={[
                      { value: '', label: 'All Cities' },
                      ...PAKISTAN_CITIES.map(city => ({ value: city, label: city }))
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Property Type</label>
                  <Select
                    value={filters.type}
                    onChange={(e) => handleFilterChange('type', e.target.value)}
                    options={[
                      { value: '', label: 'All Types' },
                      { value: 'residential', label: 'Residential' },
                      { value: 'commercial', label: 'Commercial' },
                      { value: 'plot', label: 'Plot' },
                      { value: 'luxury_home', label: 'Luxury Home' },
                      { value: 'farm_house', label: 'Farm House' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Purpose</label>
                  <Select
                    value={filters.purpose}
                    onChange={(e) => handleFilterChange('purpose', e.target.value)}
                    options={[
                      { value: 'buy', label: 'Buy' },
                      { value: 'rent', label: 'Rent' },
                      { value: 'sell', label: 'Sell' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Search Radius</label>
                  <Select
                    value={filters.radius}
                    onChange={(e) => handleFilterChange('radius', e.target.value)}
                    options={[
                      { value: '', label: 'Any Distance' },
                      { value: '1', label: '1 km' },
                      { value: '5', label: '5 km' },
                      { value: '10', label: '10 km' },
                      { value: '25', label: '25 km' },
                      { value: '50', label: '50 km' },
                    ]}
                  />
                </div>
                <div className="flex items-end gap-2">
                  <Button onClick={handleSearch} className="flex-1 bg-amber-500 hover:bg-amber-600 text-white">
                    <Search className="h-4 w-4 mr-2" /> Search
                  </Button>
                  <Button 
                    onClick={() => setShowMap(!showMap)}
                    variant={showMap ? 'primary' : 'outline'}
                    className={showMap ? 'bg-amber-500 border-amber-500' : ''}
                  >
                    <Map className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Advanced Filters Sidebar */}
          <aside className={`hidden lg:block w-72 flex-shrink-0 ${showMap ? 'hidden' : ''}`}>
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Advanced Filters</h3>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="text-slate-500 hover:text-slate-700"
                  >
                    <SlidersHorizontal className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Price Range (PKR)</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      />
                      <Input
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Bedrooms</label>
                    <Select
                      value={filters.bedrooms}
                      onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                      options={[
                        { value: '', label: 'Any' },
                        { value: '1', label: '1+' },
                        { value: '2', label: '2+' },
                        { value: '3', label: '3+' },
                        { value: '4', label: '4+' },
                        { value: '5', label: '5+' },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Area Size</label>
                    <Select
                      value={filters.areaSize}
                      onChange={(e) => handleFilterChange('areaSize', e.target.value)}
                      options={[
                        { value: '', label: 'Any' },
                        { value: '5', label: '5 Marla' },
                        { value: '10', label: '10 Marla' },
                        { value: '1', label: '1 Kanal' },
                        { value: '2', label: '2 Kanal' },
                      ]}
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={filters.featured}
                        onChange={(e) => handleFilterChange('featured', e.target.checked)}
                        className="rounded"
                      />
                      Featured Only
                    </label>
                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={filters.verified}
                        onChange={(e) => handleFilterChange('verified', e.target.checked)}
                        className="rounded"
                      />
                      Verified Only
                    </label>
                  </div>

                  <Button onClick={handleSearch} className="w-full" variant="accent">
                    Apply Filters
                  </Button>
                  <Button onClick={clearFilters} variant="outline" className="w-full">
                    Clear All
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Properties Grid/List */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  {properties.length} Properties Found
                </h2>
                <p className="text-slate-500 flex items-center gap-2">
                  {filters.city && `in ${filters.city}`}
                  {filters.type && ` • ${filters.type}`}
                  {filters.purpose && ` • ${filters.purpose}`}
                  {filters.radius && ` • ${filters.radius}km radius`}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4 mr-2" /> Filters
                </Button>
                <Button
                  variant="outline"
                  onClick={toggleViewMode}
                >
                  {viewMode === 'grid' ? <Navigation className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                </Button>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  options={[
                    { value: 'newest', label: 'Newest First' },
                    { value: 'price_low', label: 'Price: Low to High' },
                    { value: 'price_high', label: 'Price: High to Low' },
                    { value: 'popular', label: 'Most Popular' },
                  ]}
                />
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="h-96">
                    <Skeleton height={384} variant="rectangular" />
                  </Card>
                ))}
              </div>
            ) : properties.length === 0 ? (
              <Card className="text-center py-16">
                <Home className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">No Properties Found</h3>
                <p className="text-slate-500 mb-6">Try adjusting your filters or search criteria</p>
                <Button onClick={clearFilters} variant="accent">
                  Clear Filters
                </Button>
              </Card>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
                {properties.map((property, index) => (
                  <motion.div
                    key={property._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <PropertyCard property={property} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}