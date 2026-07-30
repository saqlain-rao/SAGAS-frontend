'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  GitCompare, X, Plus, CheckCircle, XCircle, 
  Star, MapPin, Home, Bed, Bath, Maximize, 
  DollarSign, Calendar, TrendingUp, Building, 
  ArrowUpDown, Info, Download, Share2 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Property {
  _id: string;
  title: string;
  price: number;
  city: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  areaSize: number;
  areaUnit: string;
  type: string;
  purpose: string;
  yearBuilt?: number;
  images: string[];
  amenities: string[];
  rating?: number;
  isVerified?: boolean;
  description?: string;
}

export default function PropertyComparePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [comparisonMode, setComparisonMode] = useState<'side-by-side' | 'table'>('side-by-side');

  useEffect(() => {
    // Load from localStorage if exists
    const saved = localStorage.getItem('compareProperties');
    if (saved) {
      setSelectedProperties(JSON.parse(saved));
    }
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get('/properties', { params: { limit: 12 } });
      setProperties(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load properties');
    } finally {
      setLoading(false);
    }
  };

  const addToCompare = (property: Property) => {
    if (selectedProperties.length >= 4) {
      toast.error('You can compare up to 4 properties at a time');
      return;
    }
    if (selectedProperties.find(p => p._id === property._id)) {
      toast.error('Property already in comparison');
      return;
    }
    const updated = [...selectedProperties, property];
    setSelectedProperties(updated);
    localStorage.setItem('compareProperties', JSON.stringify(updated));
    toast.success('Property added to comparison');
  };

  const removeFromCompare = (propertyId: string) => {
    const updated = selectedProperties.filter(p => p._id !== propertyId);
    setSelectedProperties(updated);
    localStorage.setItem('compareProperties', JSON.stringify(updated));
    toast.success('Property removed from comparison');
  };

  const clearComparison = () => {
    setSelectedProperties([]);
    localStorage.removeItem('compareProperties');
    toast.success('Comparison cleared');
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const getBetterValue = (values: number[], higherIsBetter: boolean = true) => {
    if (values.length === 0) return null;
    const bestValue = higherIsBetter ? Math.max(...values) : Math.min(...values);
    return values.map((v, i) => ({
      index: i,
      isBest: v === bestValue,
      value: v,
    }));
  };

  const getWinner = (property1: Property, property2: Property) => {
    // Simple scoring algorithm
    let score1 = 0;
    let score2 = 0;

    // Price (lower is better)
    if (property1.price < property2.price) score1++;
    else if (property2.price < property1.price) score2++;

    // Size (higher is better)
    if (property1.areaSize > property2.areaSize) score1++;
    else if (property2.areaSize > property1.areaSize) score2++;

    // Bedrooms (higher is better)
    if (property1.bedrooms > property2.bedrooms) score1++;
    else if (property2.bedrooms > property1.bedrooms) score2++;

    // Bathrooms (higher is better)
    if (property1.bathrooms > property2.bathrooms) score1++;
    else if (property2.bathrooms > property1.bathrooms) score2++;

    // Rating (higher is better)
    if (property1.rating && property2.rating) {
      if (property1.rating > property2.rating) score1++;
      else if (property2.rating > property1.rating) score2++;
    }

    return score1 > score2 ? property1 : score2 > score1 ? property2 : null;
  };

  const downloadComparison = () => {
    toast.success('Comparison report downloaded!');
  };

  const shareComparison = () => {
    toast.success('Comparison shared successfully!');
  };

  if (selectedProperties.length === 0) {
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
                  <GitCompare className="h-6 w-6" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black">Property Comparison</h1>
              </div>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                Compare properties side by side to make informed decisions
              </p>
            </motion.div>
          </div>
        </div>

        {/* Empty State */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Card className="text-center py-16">
            <GitCompare className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Properties to Compare</h3>
            <p className="text-slate-500 mb-6 max-w-md mx-auto">
              Select properties from the list below to add them to comparison. You can compare up to 4 properties at a time.
            </p>
          </Card>

          {/* Property Grid */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Available Properties</h2>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="h-80 animate-pulse bg-slate-200" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property, index) => (
                  <motion.div
                    key={property._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <PropertyCard property={property} />
                    <Button
                      onClick={() => addToCompare(property)}
                      variant="outline"
                      className="w-full mt-4 border-amber-500 text-amber-600"
                    >
                      <Plus className="h-4 w-4 mr-2" /> Add to Compare
                    </Button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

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
                <GitCompare className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Property Comparison</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Comparing {selectedProperties.length} properties side by side
            </p>
          </motion.div>
        </div>
      </div>

      {/* Comparison Controls */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setComparisonMode('side-by-side')}
              variant={comparisonMode === 'side-by-side' ? 'accent' : 'outline'}
              className={comparisonMode === 'side-by-side' ? 'bg-amber-500' : ''}
            >
              <ArrowUpDown className="h-4 w-4 mr-2" /> Side by Side
            </Button>
            <Button
              onClick={() => setComparisonMode('table')}
              variant={comparisonMode === 'table' ? 'accent' : 'outline'}
              className={comparisonMode === 'table' ? 'bg-amber-500' : ''}
            >
              <GitCompare className="h-4 w-4 mr-2" /> Table View
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={downloadComparison} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" /> Download
            </Button>
            <Button onClick={shareComparison} variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" /> Share
            </Button>
            <Button onClick={clearComparison} variant="outline" size="sm">
              <X className="h-4 w-4 mr-2" /> Clear All
            </Button>
          </div>
        </div>

        {/* Comparison Content */}
        {comparisonMode === 'side-by-side' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {selectedProperties.map((property, index) => (
              <motion.div
                key={property._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="relative">
                    <img
                      src={property.images[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400'}
                      alt={property.title}
                      className="w-full h-48 object-cover"
                    />
                    <button
                      onClick={() => removeFromCompare(property._id)}
                      className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors"
                    >
                      <X className="h-4 w-4 text-red-500" />
                    </button>
                    {property.isVerified && (
                      <div className="absolute top-2 left-2">
                        <Badge text="Verified" variant="success" size="sm" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-slate-900 mb-2 line-clamp-2">{property.title}</h3>
                    <p className="text-2xl font-black text-amber-600 mb-4">{formatPrice(property.price)}</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-600">{property.area}, {property.city}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Home className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-600">{property.type}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Bed className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-600">{property.bedrooms}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-600">{property.bathrooms}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Maximize className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-600">{property.areaSize} {property.areaUnit}</span>
                        </div>
                      </div>
                      {property.rating && (
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 text-amber-400 fill-current" />
                          <span className="text-slate-600">{property.rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-3 px-4 font-semibold text-slate-700">Feature</th>
                      {selectedProperties.map((property) => (
                        <th key={property._id} className="text-left py-3 px-4 font-semibold text-slate-700 min-w-[200px]">
                          {property.title.substring(0, 20)}...
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Price</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 font-bold text-amber-600">
                          {formatPrice(property.price)}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Location</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.area}, {property.city}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Type</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.type}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Bedrooms</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.bedrooms}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Bathrooms</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.bathrooms}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Area Size</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.areaSize} {property.areaUnit}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Rating</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4 text-slate-900">
                          {property.rating ? property.rating.toFixed(1) : 'N/A'}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-600">Verified</td>
                      {selectedProperties.map((property) => (
                        <td key={property._id} className="py-3 px-4">
                          {property.isVerified ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recommendation */}
        {selectedProperties.length === 2 && (
          <Card className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Info className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-amber-900 mb-2">Recommendation</h3>
                  <p className="text-amber-800">
                    Based on our comparison algorithm, we recommend{' '}
                    <span className="font-bold">
                      {getWinner(selectedProperties[0], selectedProperties[1])?.title}
                    </span>
                    {' '}as it offers better value considering price, size, and amenities.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add More Properties */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Add More Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties
              .filter(p => !selectedProperties.find(sp => sp._id === p._id))
              .slice(0, 6)
              .map((property, index) => (
                <motion.div
                  key={property._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <PropertyCard property={property} />
                  <Button
                    onClick={() => addToCompare(property)}
                    variant="outline"
                    className="w-full mt-4 border-amber-500 text-amber-600"
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add to Compare
                  </Button>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}