'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Building, Home, TrendingUp, ShieldCheck, School, Hospital, ShoppingBag, Coffee, Bus, Search, Filter, Star, Users, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { PAKISTAN_CITIES } from '@/shared/constants';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface AreaGuide {
  _id: string;
  city: string;
  area: string;
  description: string;
  averagePrice: number;
  priceChange: number;
  propertiesCount: number;
  amenities: {
    schools: number;
    hospitals: number;
    shopping: number;
    restaurants: number;
    transport: number;
  };
  rating: number;
  popularity: number;
  image: string;
  featured: boolean;
}

export default function AreaGuidesPage() {
  const [guides, setGuides] = useState<AreaGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('Karachi');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');

  useEffect(() => {
    fetchGuides();
  }, [selectedCity, sortBy]);

  const fetchGuides = async () => {
    try {
      setLoading(true);
      const response = await api.get('/area-guides', {
        params: { city: selectedCity, sort: sortBy }
      });
      setGuides(response.data.data || mockGuides);
    } catch (error) {
      toast.error('Failed to load area guides');
      setGuides(mockGuides);
    } finally {
      setLoading(false);
    }
  };

  const mockGuides: AreaGuide[] = [
    {
      _id: '1',
      city: 'Karachi',
      area: 'DHA Phase 6',
      description: 'DHA Phase 6 is one of the most prestigious residential areas in Karachi, known for its modern infrastructure, security, and upscale lifestyle. The area features wide roads, underground utilities, and a well-planned community.',
      averagePrice: 85000000,
      priceChange: 12.5,
      propertiesCount: 45,
      amenities: { schools: 12, hospitals: 8, shopping: 15, restaurants: 20, transport: 10 },
      rating: 4.8,
      popularity: 95,
      image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800',
      featured: true,
    },
    {
      _id: '2',
      city: 'Karachi',
      area: 'Clifton',
      description: 'Clifton is an upscale neighborhood near the coast, featuring luxury apartments, shopping malls, and fine dining. It\'s known for its vibrant nightlife and proximity to Sea View beach.',
      averagePrice: 120000000,
      priceChange: 8.3,
      propertiesCount: 32,
      amenities: { schools: 8, hospitals: 12, shopping: 25, restaurants: 35, transport: 15 },
      rating: 4.7,
      popularity: 92,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
      featured: true,
    },
    {
      _id: '3',
      city: 'Karachi',
      area: 'Gulshan-e-Iqbal',
      description: 'Gulshan-e-Iqbal is a middle-class residential area with excellent connectivity to the rest of the city. It offers a mix of apartments and houses at affordable prices.',
      averagePrice: 35000000,
      priceChange: -2.1,
      propertiesCount: 67,
      amenities: { schools: 20, hospitals: 15, shopping: 30, restaurants: 25, transport: 20 },
      rating: 4.2,
      popularity: 85,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      featured: false,
    },
    {
      _id: '4',
      city: 'Karachi',
      area: 'Bahria Town',
      description: 'Bahria Town is a master-planned community offering modern amenities, theme parks, and a gated environment. It\'s popular among families looking for a secure lifestyle.',
      averagePrice: 28000000,
      priceChange: 5.7,
      propertiesCount: 89,
      amenities: { schools: 15, hospitals: 10, shopping: 20, restaurants: 18, transport: 12 },
      rating: 4.5,
      popularity: 88,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      featured: true,
    },
    {
      _id: '5',
      city: 'Karachi',
      area: 'North Nazimabad',
      description: 'North Nazimabad is a well-established residential area with good schools, hospitals, and shopping centers. It offers a balanced lifestyle at reasonable prices.',
      averagePrice: 42000000,
      priceChange: 0.5,
      propertiesCount: 54,
      amenities: { schools: 18, hospitals: 12, shopping: 22, restaurants: 15, transport: 18 },
      rating: 4.3,
      popularity: 80,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      featured: false,
    },
  ];

  const filteredGuides = guides.filter(guide =>
    guide.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `${(price / 10000000).toFixed(1)} Crore`;
    } else if (price >= 1000000) {
      return `${(price / 1000000).toFixed(1)} Million`;
    }
    return price.toLocaleString();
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
                <MapPin className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Area Guides</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Comprehensive guides to help you discover the perfect neighborhood in Pakistan
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Search Areas</label>
                <Input
                  placeholder="Search by area name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                <Select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  options={PAKISTAN_CITIES.map(city => ({ value: city, label: city }))}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Sort By</label>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  options={[
                    { value: 'popularity', label: 'Most Popular' },
                    { value: 'price_low', label: 'Price: Low to High' },
                    { value: 'price_high', label: 'Price: High to Low' },
                    { value: 'rating', label: 'Highest Rated' },
                  ]}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Areas */}
        {!searchQuery && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Star className="h-6 w-6 text-amber-500" />
              Featured Areas in {selectedCity}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guides.filter(g => g.featured).slice(0, 2).map((guide, index) => (
                <motion.div
                  key={guide._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-2xl transition-all border-2 border-amber-500">
                    <div className="relative h-48">
                      <img
                        src={guide.image}
                        alt={guide.area}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge text="Featured" variant="accent" />
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-2 rounded-lg">
                          <Star className="h-4 w-4 text-amber-400 fill-current" />
                          <span className="text-white font-semibold">{guide.rating}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{guide.area}</h3>
                      <p className="text-slate-600 mb-4 line-clamp-2">{guide.description}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-slate-500">Average Price</p>
                          <p className="text-lg font-bold text-amber-600">{formatPrice(guide.averagePrice)}</p>
                        </div>
                        <Button variant="outline" className="border-amber-500 text-amber-600">
                          View Guide <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* All Areas Grid */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <MapPin className="h-6 w-6 text-amber-500" />
            All Areas in {selectedCity}
          </h2>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-64">
                  <div className="h-32 bg-slate-200 animate-pulse" />
                  <CardContent className="p-4">
                    <div className="h-4 bg-slate-200 animate-pulse mb-2" />
                    <div className="h-3 bg-slate-200 animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredGuides.length === 0 ? (
            <Card className="text-center py-16">
              <MapPin className="h-16 w-16 mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">No Areas Found</h3>
              <p className="text-slate-500 mb-6">Try adjusting your search or filters</p>
              <Button onClick={() => setSearchQuery('')} variant="accent">
                Clear Search
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGuides.map((guide, index) => (
                <motion.div
                  key={guide._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-all border-2 border-slate-200 hover:border-amber-500">
                    <div className="relative h-40">
                      <img
                        src={guide.image}
                        alt={guide.area}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3">
                        <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg">
                          <Star className="h-3 w-3 text-amber-400 fill-current" />
                          <span className="text-white text-sm font-semibold">{guide.rating}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{guide.area}</h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2">{guide.description}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Home className="h-4 w-4 text-amber-500" />
                          <span>{guide.propertiesCount} properties</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Users className="h-4 w-4 text-amber-500" />
                          <span>{guide.popularity}% popular</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                        <div>
                          <p className="text-xs text-slate-500">Avg Price</p>
                          <p className="text-sm font-bold text-amber-600">{formatPrice(guide.averagePrice)}</p>
                        </div>
                        <Button size="sm" variant="outline" className="border-amber-500 text-amber-600">
                          Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}