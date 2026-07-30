'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Filter, RefreshCw, ArrowUpDown, TrendingUp, 
  MapPin, Home, DollarSign, Layers, Zap, Info, CheckCircle 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface SimilarProperty {
  _id: string;
  title: string;
  price: number;
  city: string;
  area: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  areaSize: number;
  areaUnit: string;
  images: string[];
  purpose: string;
  similarityScore: number;
  matchReasons: string[];
}

interface SimilarPropertiesProps {
  propertyId: string;
  maxResults?: number;
  showReasons?: boolean;
}

const algorithms = [
  { value: 'hybrid', label: 'Smart Match', icon: Sparkles, description: 'Balanced algorithm considering all factors' },
  { value: 'price', label: 'Price Range', icon: DollarSign, description: 'Properties with similar prices' },
  { value: 'location', label: 'Location Based', icon: MapPin, description: 'Properties in same area' },
  { value: 'features', label: 'Features Match', icon: Layers, description: 'Similar bedrooms, bathrooms, size' },
];

export function SimilarProperties({ 
  propertyId, 
  maxResults = 4, 
  showReasons = true 
}: SimilarPropertiesProps) {
  const [similarProperties, setSimilarProperties] = useState<SimilarProperty[]>([]);
  const [loading, setLoading] = useState(false);
  const [algorithm, setAlgorithm] = useState<'hybrid' | 'price' | 'location' | 'features'>('hybrid');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetchSimilarProperties();
  }, [propertyId, algorithm]);

  const fetchSimilarProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/properties/${propertyId}/similar`, {
        params: { algorithm, limit: maxResults }
      });
      setSimilarProperties(response.data.data || []);
    } catch (error) {
      toast.error('Failed to load similar properties');
      setSimilarProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-blue-600 bg-blue-50';
    if (score >= 40) return 'text-amber-600 bg-amber-50';
    return 'text-slate-600 bg-slate-50';
  };

  const getMatchLabel = (score: number) => {
    if (score >= 80) return 'Excellent Match';
    if (score >= 60) return 'Good Match';
    if (score >= 40) return 'Fair Match';
    return 'Similar';
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(maxResults)].map((_, i) => (
              <div key={i} className="h-80 bg-slate-200 rounded-xl animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (similarProperties.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              Similar Properties
            </CardTitle>
            <CardDescription>
              Properties that match your preferences using AI-powered algorithm
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as any)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-amber-500 focus:outline-none"
            >
              {algorithms.map((algo) => (
                <option key={algo.value} value={algo.value}>{algo.label}</option>
              ))}
            </select>
            <Button onClick={fetchSimilarProperties} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Algorithm Info */}
        <div className="mb-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-amber-900 mb-1">
                {algorithms.find(a => a.value === algorithm)?.label}
              </p>
              <p className="text-sm text-amber-800">
                {algorithms.find(a => a.value === algorithm)?.description}
              </p>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {similarProperties.map((property, index) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative">
                <PropertyCard property={property as any} />
                
                {/* Similarity Score */}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${getMatchColor(property.similarityScore)}`}>
                  {property.similarityScore}% Match
                </div>

                {/* Match Reasons */}
                {showReasons && expanded && (
                  <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 border-t border-slate-200">
                    <div className="flex items-center gap-1 mb-1">
                      <Zap className="h-3 w-3 text-amber-500" />
                      <span className="text-xs font-semibold text-slate-700">Why this matches:</span>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {property.matchReasons.slice(0, 3).map((reason, i) => (
                        <li key={i} className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Toggle Reasons */}
        {showReasons && (
          <Button
            onClick={() => setExpanded(!expanded)}
            variant="outline"
            size="sm"
            className="mt-4"
          >
            {expanded ? 'Hide' : 'Show'} Match Details
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

// Standalone page for similar properties
export default function SimilarPropertiesPage() {
  const [propertyId, setPropertyId] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<any>(null);

  const handleSearch = async () => {
    try {
      const response = await api.get('/properties', { params: { search: propertyId } });
      setSearchResults(response.data.data || []);
    } catch (error) {
      toast.error('Failed to search properties');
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
                <Sparkles className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">AI Property Matching</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Find similar properties using our intelligent matching algorithm
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Enter property ID or search..."
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none"
              />
              <Button onClick={handleSearch} variant="accent">
                <Filter className="h-4 w-4 mr-2" /> Search
              </Button>
            </div>

            {searchResults.length > 0 && (
              <div className="mt-4 space-y-2">
                <p className="text-sm font-semibold text-slate-700">Search Results:</p>
                {searchResults.map((property) => (
                  <button
                    key={property._id}
                    onClick={() => setSelectedProperty(property)}
                    className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                  >
                    <p className="font-medium text-slate-900">{property.title}</p>
                    <p className="text-sm text-slate-500">{property.city} • {property.area}</p>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Similar Properties */}
        {selectedProperty && (
          <SimilarProperties
            propertyId={selectedProperty._id}
            maxResults={6}
            showReasons={true}
          />
        )}

        {/* Algorithm Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpDown className="h-5 w-5 text-amber-500" />
              How Our Algorithm Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Factors We Consider</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Price range (within 20% variance)
                  </li>
                  <li className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Location proximity (same area/neighborhood)
                  </li>
                  <li className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Property type (residential, commercial, etc.)
                  </li>
                  <li className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Size (bedrooms, bathrooms, area)
                  </li>
                  <li className="flex items-center gap-2 text-slate-600">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Amenities and features
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Algorithm Types</h3>
                <div className="space-y-3">
                  {algorithms.map((algo) => {
                    const Icon = algo.icon;
                    return (
                      <div key={algo.value} className="p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="h-4 w-4 text-amber-500" />
                          <span className="font-semibold text-slate-900">{algo.label}</span>
                        </div>
                        <p className="text-sm text-slate-600">{algo.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}