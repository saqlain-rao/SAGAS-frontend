'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Navigation, Layers, Search, Filter, 
  ChevronDown, Info, X, Map, Satellite, Phone, 
  MessageCircle, Eye, Heart, Star, CheckCircle, 
  Maximize2, Locate, Calendar, TrendingUp, Square, Home 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface MapProperty {
  _id: string;
  title: string;
  price: number;
  city: string;
  area: string;
  areaSize: number;
  areaUnit: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
  purpose: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  images: string[];
  rating?: number;
  isVerified?: boolean;
  distance?: number;
}

interface GoogleMapProps {
  properties: MapProperty[];
  center?: { lat: number; lng: number };
  zoom?: number;
  onPropertyClick?: (property: MapProperty) => void;
  showControls?: boolean;
  showInfoWindow?: boolean;
  height?: string;
}

export function GoogleMap({ 
  properties, 
  center = { lat: 24.8607, lng: 67.0011 }, // Karachi default
  zoom = 12,
  onPropertyClick,
  showControls = true,
  showInfoWindow = true,
  height = '500px'
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite' | 'hybrid'>('roadmap');
  const [selectedProperty, setSelectedProperty] = useState<MapProperty | null>(null);
  const [showMap, setShowMap] = useState(true);

  // In a real implementation, this would load Google Maps API
  // For now, we'll create a mock implementation
  useEffect(() => {
    // Simulate Google Maps loading
    setTimeout(() => {
      setMapLoaded(true);
    }, 1000);
  }, []);

  const handlePropertyClick = (property: MapProperty) => {
    setSelectedProperty(property);
    if (onPropertyClick) {
      onPropertyClick(property);
    }
  };

  const centerOnProperty = (property: MapProperty) => {
    // In real implementation, this would pan the map to the property
    toast.success(`Centering on ${property.title}`);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          toast.success(`Location found: ${position.coords.latitude}, ${position.coords.longitude}`);
          // In real implementation, this would center the map
        },
        (error) => {
          toast.error('Unable to get your location');
        }
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const formatDistance = (distance?: number) => {
    if (!distance) return '';
    if (distance < 1) return `${Math.round(distance * 1000)}m`;
    return `${distance.toFixed(1)}km`;
  };

  return (
    <div className="relative">
      {/* Map Placeholder - In real implementation, this would be a Google Maps component */}
      <div
        ref={mapRef}
        style={{ height }}
        className="bg-slate-200 rounded-xl overflow-hidden relative"
      >
        {!mapLoaded ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Map className="h-12 w-12 mx-auto text-slate-400 animate-pulse mb-4" />
              <p className="text-slate-500">Loading map...</p>
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
            <div className="text-center">
              <Map className="h-16 w-16 mx-auto text-slate-400 mb-4" />
              <p className="text-xl font-bold text-slate-600 mb-2">Google Maps Integration</p>
              <p className="text-slate-500 mb-4">
                {properties.length} properties found on map
              </p>
              <div className="flex gap-2 justify-center mt-4">
                <Badge text={`${properties.length} Properties`} variant="info" />
                <Badge text={properties.filter(p => p.isVerified).length + ' Verified'} variant="success" />
              </div>
            </div>
          </div>
        )}

        {/* Map Controls */}
        {showControls && mapLoaded && (
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={() => setMapType('roadmap')}
                className={`p-2 hover:bg-slate-100 ${mapType === 'roadmap' ? 'bg-slate-100' : ''}`}
                title="Roadmap"
              >
                <Map className="h-5 w-5 text-slate-600" />
              </button>
              <button
                onClick={() => setMapType('satellite')}
                className={`p-2 hover:bg-slate-100 ${mapType === 'satellite' ? 'bg-slate-100' : ''}`}
                title="Satellite"
              >
                <Satellite className="h-5 w-5 text-slate-600" />
              </button>
              <button
                onClick={() => setMapType('hybrid')}
                className={`p-2 hover:bg-slate-100 ${mapType === 'hybrid' ? 'bg-slate-100' : ''}`}
                title="Hybrid"
              >
                <Layers className="h-5 w-5 text-slate-600" />
              </button>
            </div>
            <button
              onClick={getCurrentLocation}
              className="bg-white rounded-lg shadow-lg p-2 hover:bg-slate-100"
              title="My Location"
            >
              <Locate className="h-5 w-5 text-slate-600" />
            </button>
          </div>
        )}

        {/* Property Markers */}
        {mapLoaded && properties.map((property, index) => (
          <div
            key={property._id}
            onClick={() => handlePropertyClick(property)}
            className="absolute cursor-pointer group"
            style={{
              left: `${((property.coordinates.lng - (center.lng - 5)) / 10) * 100}%`,
              top: `${((center.lat + 5 - property.coordinates.lat) / 10) * 100}%`,
            }}
          >
            <div className="relative">
              <div className="p-2 bg-amber-500 rounded-full shadow-lg hover:scale-110 transition-transform">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-black rounded-full border-2 border-white">
                <span className="text-white text-xs font-bold">
                  {property.price > 10000000 
                    ? `${(property.price / 10000000).toFixed(1)}Cr` 
                    : `${(property.price / 100000).toFixed(1)}L`}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Window */}
      {showInfoWindow && selectedProperty && (
        <Card className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-2xl z-10">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <img
                src={selectedProperty.images[0]}
                alt={selectedProperty.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-slate-900 line-clamp-1">{selectedProperty.title}</h3>
                  <button
                    onClick={() => setSelectedProperty(null)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-sm text-slate-500 mb-2">{selectedProperty.area}, {selectedProperty.city}</p>
                <p className="text-lg font-bold text-amber-600">{formatPrice(selectedProperty.price)}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span>{selectedProperty.rating || 'N/A'}</span>
                  </div>
                  {selectedProperty.distance && (
                    <div className="flex items-center gap-1">
                      <Navigation className="h-4 w-4" />
                      <span>{formatDistance(selectedProperty.distance)}</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2 mt-3">
                  <Button
                    onClick={() => centerOnProperty(selectedProperty)}
                    variant="outline"
                    size="sm"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button
                    variant="accent"
                    size="sm"
                  >
                    <Heart className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Standalone page for map-based property search
export default function GoogleMapsPage() {
  const [properties, setProperties] = useState<MapProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchRadius, setSearchRadius] = useState(5);
  const [propertyType, setPropertyType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<MapProperty | null>(null);

  useEffect(() => {
    fetchProperties();
  }, [searchRadius, propertyType, priceRange]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get('/properties/nearby', {
        params: {
          lat: 24.8607,
          lng: 67.0011,
          radius: searchRadius,
          type: propertyType !== 'all' ? propertyType : undefined,
          priceRange: priceRange !== 'all' ? priceRange : undefined,
        }
      });
      setProperties(response.data.data || mockProperties);
    } catch (error) {
      toast.error('Failed to load properties');
      setProperties(mockProperties);
    } finally {
      setLoading(false);
    }
  };

  const mockProperties: MapProperty[] = [
    {
      _id: 'prop1',
      title: '5 Marla House in DHA Phase 6',
      price: 85000000,
      city: 'Karachi',
      area: 'DHA Phase 6',
      areaSize: 1361.25,
      areaUnit: 'sqft',
      bedrooms: 3,
      bathrooms: 2,
      type: 'residential',
      purpose: 'sell',
      coordinates: { lat: 24.8675, lng: 67.0555 },
      images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400'],
      rating: 4.5,
      isVerified: true,
      distance: 2.3,
    },
    {
      _id: 'prop2',
      title: 'Apartment in Bahria Town',
      price: 28000000,
      city: 'Karachi',
      area: 'Bahria Town',
      areaSize: 1200,
      areaUnit: 'sqft',
      bedrooms: 2,
      bathrooms: 2,
      type: 'residential',
      purpose: 'sell',
      coordinates: { lat: 24.8455, lng: 67.0355 },
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
      rating: 4.2,
      isVerified: true,
      distance: 4.1,
    },
    {
      _id: 'prop3',
      title: 'Commercial Plot in Clifton',
      price: 120000000,
      city: 'Karachi',
      area: 'Clifton',
      areaSize: 5445,
      areaUnit: 'sqft',
      bedrooms: 0,
      bathrooms: 0,
      type: 'commercial',
      purpose: 'sell',
      coordinates: {  lat: 24.8255, lng: 67.0255 },
      images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400'],
      rating: 4.0,
      isVerified: false,
      distance: 1.8,
    },
  ];

  const formatPrice = (price: number) => {
    return price.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const formatDistance = (distance?: number) => {
    if (!distance) return '';
    if (distance < 1) return `${Math.round(distance * 1000)}m`;
    return `${distance.toFixed(1)}km`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Map className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Google Maps Integration</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Find properties on an interactive map with location-based search
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-amber-500" />
                  Map Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Search Radius</label>
                  <Select
                    value={searchRadius.toString()}
                    onChange={(e) => setSearchRadius(parseFloat(e.target.value))}
                    options={[
                      { value: '1', label: '1 km' },
                      { value: '3', label: '3 km' },
                      { value: '5', label: '5 km' },
                      { value: '10', label: '10 km' },
                      { value: '20', label: '20 km' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Property Type</label>
                  <Select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Types' },
                      { value: 'residential', label: 'Residential' },
                      { value: 'commercial', label: 'Commercial' },
                      { value: 'plot', label: 'Plot' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Price Range</label>
                  <Select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    options={[
                      { value: 'all', label: 'All Prices' },
                      { value: '0-5000000', label: 'Under 50 Lac' },
                      { value: '5000000-10000000', label: '50 Lac - 1 Crore' },
                      { value: '10000000-50000000', label: '1-5 Crore' },
                      { value: '50000000+', label: '5+ Crore' },
                    ]}
                  />
                </div>
                <Button
                  onClick={() => setShowFilters(!showFilters)}
                  variant="outline"
                  className="w-full"
                >
                  {showFilters ? 'Hide Advanced Filters' : 'Show Advanced Filters'}
                </Button>
              </CardContent>
            </Card>

            {/* Map Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-amber-500" />
                  Map Stats
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Properties Found</span>
                    <span className="font-bold text-slate-900">{properties.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Search Radius</span>
                    <span className="font-bold text-slate-900">{searchRadius} km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Verified</span>
                    <span className="font-bold text-slate-900">{properties.filter(p => p.isVerified).length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <GoogleMap
              properties={properties}
              center={{ lat: 24.8607, lng: 67.0011 }}
              zoom={12}
              onPropertyClick={(property) => setSelectedProperty(property)}
              showControls={true}
              showInfoWindow={true}
              height="600px"
            />
          </div>
        </div>

        {/* Selected Property Details */}
        {selectedProperty && (
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <img
                  src={selectedProperty.images[0]}
                  alt={selectedProperty.title}
                  className="w-32 h-32 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold text-slate-900">{selectedProperty.title}</h3>
                    <div className="flex gap-2">
                      {selectedProperty.isVerified && (
                        <Badge text="Verified" variant="success" />
                      )}
                      <Badge text={selectedProperty.type} variant="info" />
                    </div>
                  </div>
                  <p className="text-slate-600 mb-2">{selectedProperty.area}, {selectedProperty.city}</p>
                  <p className="text-3xl font-black text-amber-600 mb-4">{formatPrice(selectedProperty.price)}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-400 fill-current" />
                      <span>{selectedProperty.rating || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square className="h-4 w-4" />
                      <span>{selectedProperty.areaSize} {selectedProperty.areaUnit}</span>
                    </div>
                    {selectedProperty.bedrooms > 0 && (
                      <div className="flex items-center gap-1">
                        <Home className="h-4 w-4" />
                        <span>{selectedProperty.bedrooms} Beds</span>
                      </div>
                    )}
                    {selectedProperty.distance && (
                      <div className="flex items-center gap-1">
                        <Navigation className="h-4 w-4" />
                        <span>{formatDistance(selectedProperty.distance)} away</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <Button variant="accent" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" /> View Details
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Heart className="h-4 w-4 mr-2" /> Save
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Phone className="h-4 w-4 mr-2" /> Contact
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}