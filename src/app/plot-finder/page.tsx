'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Search, Filter, Grid, LayoutGrid, Layers, 
  Compass, Navigation, CheckCircle, Star, TrendingUp, 
  Building2, Info, Plus, Bookmark, Share2, ArrowUpDown,
  Home, DollarSign, Square, Target, Maximize, Map, Phone 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Plot {
  _id: string;
  title: string;
  type: 'residential_plot' | 'commercial_plot' | 'agricultural' | 'industrial';
  price: number;
  city: string;
  area: string;
  areaSize: number;
  areaUnit: string;
  dimensions?: {
    length: number;
    width: number;
  };
  zoning: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  amenities: string[];
  nearby: string[];
  images: string[];
  isCorner: boolean;
  facing: string;
  roadAccess: boolean;
  utilities: {
    electricity: boolean;
    gas: boolean;
    water: boolean;
    sewerage: boolean;
  };
  topography: 'flat' | 'sloped' | 'elevated';
  soilType: string;
  landUse: string;
  developer?: string;
  society: string;
  phase?: string;
  sector?: string;
  block?: string;
  plotNumber: string;
  status: 'available' | 'reserved' | 'sold';
  rating?: number;
  isVerified: boolean;
  createdAt: Date;
}

export default function PlotFinderPage() {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Filters
  const [cityFilter, setCityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [areaFilter, setAreaFilter] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sizeRange, setSizeRange] = useState('all');
  const [zoningFilter, setZoningFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchPlots();
  }, [cityFilter, typeFilter, areaFilter, priceRange, sizeRange, zoningFilter, sortBy]);

  const fetchPlots = async () => {
    try {
      setLoading(true);
      const response = await api.get('/plots', {
        params: {
          search: searchQuery,
          city: cityFilter !== 'all' ? cityFilter : undefined,
          type: typeFilter !== 'all' ? typeFilter : undefined,
          area: areaFilter !== 'all' ? areaFilter : undefined,
          priceRange: priceRange !== 'all' ? priceRange : undefined,
          sizeRange: sizeRange !== 'all' ? sizeRange : undefined,
          zoning: zoningFilter !== 'all' ? zoningFilter : undefined,
          sortBy,
        }
      });
      setPlots(response.data.data || mockPlots);
    } catch (error) {
      toast.error('Failed to load plots');
      setPlots(mockPlots);
    } finally {
      setLoading(false);
    }
  };

  const mockPlots: Plot[] = [
    {
      _id: 'plot1',
      title: '10 Marla Plot in DHA Phase 6',
      type: 'residential_plot',
      price: 25000000,
      city: 'Karachi',
      area: 'DHA Phase 6',
      areaSize: 2722.5,
      areaUnit: 'sqft',
      dimensions: {
        length: 50,
        width: 54.45,
      },
      zoning: 'residential',
      location: {
        lat: 24.8767,
        lng: 67.0632,
        address: 'DHA Phase 6, Karachi',
      },
      amenities: ['Electricity', 'Gas', 'Water', 'Sewerage'],
      nearby: ['School', 'Hospital', 'Market', 'Park'],
      images: ['https://images.unsplash.com/photo-1500382017468-9049fed747cf?w=400'],
      isCorner: true,
      facing: 'East',
      roadAccess: true,
      utilities: {
        electricity: true,
        gas: true,
        water: true,
        sewerage: true,
      },
      topography: 'flat',
      soilType: 'Suitable for construction',
      landUse: 'residential',
      developer: 'DHA',
      society: 'DHA',
      phase: 'Phase 6',
      sector: '',
      block: 'Block A',
      plotNumber: '123',
      status: 'available',
      rating: 4.5,
      isVerified: true,
      createdAt: new Date('2024-01-20'),
    },
    {
      _id: 'plot2',
      title: '1 Kanal Commercial Plot in Blue Area',
      type: 'commercial_plot',
      price: 120000000,
      city: 'Islamabad',
      area: 'Blue Area',
      areaSize: 5445,
      areaUnit: 'sqft',
      dimensions: {
        length: 100,
        width: 54.45,
      },
      zoning: 'commercial',
      location: {
        lat: 33.7338,
        lng: 73.0869,
        address: 'Blue Area, Islamabad',
      },
      amenities: ['Electricity', 'Gas', 'Water', 'Sewerage'],
      nearby: ['Bank', 'Restaurant', 'Office', 'Parking'],
      images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'],
      isCorner: false,
      facing: 'North',
      roadAccess: true,
      utilities: {
        electricity: true,
        gas: true,
        water: true,
        sewerage: true,
      },
      topography: 'flat',
      soilType: 'Suitable for construction',
      landUse: 'commercial',
      society: 'CDA',
      phase: '',
      sector: 'Sector G',
      block: '',
      plotNumber: '456',
      status: 'available',
      rating: 4.8,
      isVerified: true,
      createdAt: new Date('2024-01-18'),
    },
    {
      _id: 'plot3',
      title: '5 Marla Agricultural Land in outskirts',
      type: 'agricultural',
      price: 8000000,
      city: 'Lahore',
      area: 'Raiwind Road',
      areaSize: 1361.25,
      areaUnit: 'sqft',
      dimensions: {
        length: 35,
        width: 38.9,
      },
      zoning: 'agricultural',
      location: {
        lat: 31.5204,
        lng: 74.3587,
        address: 'Raiwind Road, Lahore',
      },
      amenities: ['Water'],
      nearby: ['Village', 'Market', 'School'],
      images: ['https://images.unsplash.com/photo-1500382017468-9049fed747cf?w=400'],
      isCorner: false,
      facing: 'South',
      roadAccess: true,
      utilities: {
        electricity: false,
        gas: false,
        water: true,
        sewerage: false,
      },
      topography: 'sloped',
      soilType: 'Agricultural',
      landUse: 'agricultural',
      society: '',
      phase: '',
      sector: '',
      block: '',
      plotNumber: '789',
      status: 'available',
      rating: 3.5,
      isVerified: false,
      createdAt: new Date('2024-01-15'),
    },
    {
      _id: 'plot4',
      title: '2 Kanla Industrial Plot in Industrial Estate',
      type: 'industrial',
      price: 85000000,
      city: 'Faisalabad',
      area: 'Industrial Estate',
      areaSize: 10890,
      areaUnit: 'sqft',
      dimensions: {
        length: 200,
        width: 54.45,
      },
      zoning: 'industrial',
      location: {
        lat: 31.4268,
        lng: 73.0751,
        address: 'Industrial Estate, Faisalabad',
      },
      amenities: ['Electricity', 'Gas', 'Water', 'Sewerage'],
      nearby: ['Factory', 'Warehouse', 'Highway'],
      images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'],
      isCorner: true,
      facing: 'West',
      roadAccess: true,
      utilities: {
        electricity: true,
        gas: true,
        water: true,
        sewerage: true,
      },
      topography: 'flat',
      soilType: 'Industrial',
      landUse: 'industrial',
      society: 'FIEDMC',
      phase: 'Phase 1',
      sector: '',
      block: 'Block B',
      plotNumber: '234',
      status: 'reserved',
      rating: 4.2,
      isVerified: true,
      createdAt: new Date('2024-01-12'),
    },
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const getPlotTypeIcon = (type: string) => {
    const icons: Record<string, any> = {
      residential_plot: Home,
      commercial_plot: Building2,
      agricultural: Layers,
      industrial: Building2,
    };
    return icons[type] || Layers;
  };

  const getZoningColor = (zoning: string) => {
    const colors: Record<string, string> = {
      residential: 'bg-green-100 text-green-700',
      commercial: 'bg-blue-100 text-blue-700',
      agricultural: 'bg-amber-100 text-amber-700',
      industrial: 'bg-purple-100 text-purple-700',
    };
    return colors[zoning] || 'bg-slate-100 text-slate-700';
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
              <h1 className="text-4xl md:text-5xl font-black">Plot Finder</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Find residential, commercial, and agricultural plots across Pakistan
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search plots by location, society, developer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Cities' },
                    { value: 'Karachi', label: 'Karachi' },
                    { value: 'Lahore', label: 'Lahore' },
                    { value: 'Islamabad', label: 'Islamabad' },
                    { value: 'Rawalpindi', label: 'Rawalpindi' },
                    { value: 'Faisalabad', label: 'Faisalabad' },
                  ]}
                />
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Types' },
                    { value: 'residential_plot', label: 'Residential' },
                    { value: 'commercial_plot', label: 'Commercial' },
                    { value: 'agricultural', label: 'Agricultural' },
                    { value: 'industrial', label: 'Industrial' },
                  ]}
                />
                <Select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Prices' },
                    { value: '0-10000000', label: 'Under 1 Crore' },
                    { value: '10000000-50000000', label: '1-5 Crore' },
                    { value: '50000000-100000000', label: '5-10 Crore' },
                    { value: '100000000+', label: '10+ Crore' },
                  ]}
                />
                <Button
                  onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  variant="outline"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Advanced
                </Button>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setViewMode('grid')}
                    variant={viewMode === 'grid' ? 'accent' : 'outline'}
                    className={viewMode === 'grid' ? 'bg-amber-500' : ''}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={() => setViewMode('map')}
                    variant={viewMode === 'map' ? 'accent' : 'outline'}
                    className={viewMode === 'map' ? 'bg-amber-500' : ''}
                  >
                    <Map className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Area</label>
                  <Select
                    value={areaFilter}
                    onChange={(e) => setAreaFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Areas' },
                      { value: 'DHA', label: 'DHA' },
                      { value: 'Bahria Town', label: 'Bahria Town' },
                      { value: 'Blue Area', label: 'Blue Area' },
                      { value: 'Industrial Estate', label: 'Industrial Estate' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Size Range</label>
                  <Select
                    value={sizeRange}
                    onChange={(e) => setSizeRange(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Sizes' },
                      { value: '0-2722', label: 'Under 10 Marla' },
                      { value: '2722-5445', label: '10 Marla - 1 Kanal' },
                      { value: '5445-10890', label: '1-2 Kanal' },
                      { value: '10890+', label: '2+ Kanal' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Zoning</label>
                  <Select
                    value={zoningFilter}
                    onChange={(e) => setZoningFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Zoning' },
                      { value: 'residential', label: 'Residential' },
                      { value: 'commercial', label: 'Commercial' },
                      { value: 'agricultural', label: 'Agricultural' },
                      { value: 'industrial', label: 'Industrial' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Sort By</label>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    options={[
                      { value: 'newest', label: 'Newest First' },
                      { value: 'price_low', label: 'Price: Low to High' },
                      { value: 'price_high', label: 'Price: High to Low' },
                      { value: 'size_large', label: 'Size: Large to Small' },
                      { value: 'size_small', label: 'Size: Small to Large' },
                    ]}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <Square className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Plots</p>
                  <p className="text-2xl font-bold text-slate-900">{plots.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Home className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Residential</p>
                  <p className="text-2xl font-bold text-slate-900">{plots.filter(p => p.type === 'residential_plot').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Commercial</p>
                  <p className="text-2xl font-bold text-slate-900">{plots.filter(p => p.type === 'commercial_plot').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Featured</p>
                  <p className="text-2xl font-bold text-slate-900">{plots.filter(p => p.isVerified).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Plot Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-96 animate-pulse bg-slate-200" />
            ))}
          </div>
        ) : plots.length === 0 ? (
          <Card className="text-center py-16">
            <MapPin className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Plots Found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters or search criteria</p>
            <Button onClick={() => {
              setSearchQuery('');
              setCityFilter('all');
              setTypeFilter('all');
              setAreaFilter('all');
              setPriceRange('all');
              setSizeRange('all');
              setZoningFilter('all');
            }} variant="accent">
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plots.map((plot, index) => (
              <motion.div
                key={plot._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all border-2 border-slate-200 hover:border-amber-500">
                  <div className="relative">
                    <img
                      src={plot.images[0]}
                      alt={plot.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <Badge text={plot.zoning} variant={getZoningColor(plot.zoning) as any} size="sm" />
                      {plot.isCorner && (
                        <Badge text="Corner Plot" variant="accent" size="sm" />
                      )}
                      {plot.isVerified && (
                        <div className="p-1 rounded-full bg-amber-500">
                          <CheckCircle className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm" className="bg-white/90 hover:bg-white">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-white/90 hover:bg-white">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 line-clamp-2 mb-1">{plot.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <MapPin className="h-4 w-4" />
                          <span>{plot.area}, {plot.city}</span>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                        {getPlotTypeIcon(plot.type)({ className: 'h-5 w-5' })}
                      </div>
                    </div>

                    <div className="text-2xl font-black text-amber-600 mb-4">{formatPrice(plot.price)}</div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Maximize className="h-4 w-4" />
                        <span>{plot.areaSize.toLocaleString()} {plot.areaUnit}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <Compass className="h-4 w-4" />
                        <span>{plot.facing}</span>
                      </div>
                      {plot.dimensions && (
                        <div className="flex items-center gap-1 text-slate-600">
                          <LayoutGrid className="h-4 w-4" />
                          <span>{plot.dimensions.length}x{plot.dimensions.width}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-slate-600">
                        <Navigation className="h-4 w-4" />
                        <span>{plot.roadAccess ? 'Road Access' : 'No Road'}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {plot.amenities.slice(0, 3).map((amenity) => (
                        <Badge key={amenity} text={amenity} variant="outline" size="sm" />
                      ))}
                      {plot.amenities.length > 3 && (
                        <Badge text={`+${plot.amenities.length - 3}`} variant="default" size="sm" />
                      )}
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      {plot.utilities.electricity && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {plot.utilities.gas && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {plot.utilities.water && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {plot.utilities.sewerage && <CheckCircle className="h-4 w-4 text-green-500" />}
                      <span className="text-sm text-slate-500">Utilities Available</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="accent" className="flex-1">
                        <Info className="h-4 w-4 mr-2" /> View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4" />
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
  );
}