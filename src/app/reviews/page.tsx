'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, Search, Filter, TrendingUp, Award, CheckCircle,
  MapPin, Building2, User, Calendar, BarChart3 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import { ProductReviews } from '@/components/reviews/ProductReviews';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function ReviewsPage() {
  const [selectedEntity, setSelectedEntity] = useState<{
    type: 'property' | 'agent' | 'agency' | 'service';
    id: string;
    name: string;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortFilter, setSortFilter] = useState('recent');

  const entities = [
    {
      type: 'property' as const,
      id: 'prop1',
      name: '5 Marla House in DHA Phase 6',
      rating: 4.8,
      reviews: 124,
      location: 'Karachi',
    },
    {
      type: 'agent' as const,
      id: 'agent1',
      name: 'Ahmed Khan - Elite Real Estate',
      rating: 4.9,
      reviews: 89,
      location: 'Karachi',
    },
    {
      type: 'agency' as const,
      id: 'agency1',
      name: 'Elite Real Estate',
      rating: 4.7,
      reviews: 234,
      location: 'Karachi',
    },
    {
      type: 'service' as const,
      id: 'service1',
      name: 'Dr. Ali Hassan - Civil Engineer',
      rating: 4.9,
      reviews: 127,
      location: 'Karachi',
    },
  ];

  const filteredEntities = entities.filter(entity => {
    const matchesSearch = entity.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || entity.type === typeFilter;
    return matchesSearch && matchesType;
  });

  if (selectedEntity) {
    return (
      <div className="min-h-screen bg-slate-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setSelectedEntity(null)}
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                ← Back
              </Button>
              <div>
                <h1 className="text-3xl font-black">{selectedEntity.name}</h1>
                <p className="text-slate-300">Reviews and Ratings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          <ProductReviews
            entityType={selectedEntity.type}
            entityId={selectedEntity.id}
            entityName={selectedEntity.name}
          />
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
                <Star className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Reviews & Ratings</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Browse reviews for properties, agents, agencies, and services
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Reviews</p>
                  <p className="text-2xl font-bold text-slate-900">12,847</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Verified Reviews</p>
                  <p className="text-2xl font-bold text-slate-900">10,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Properties Rated</p>
                  <p className="text-2xl font-bold text-slate-900">4,521</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Agents Rated</p>
                  <p className="text-2xl font-bold text-slate-900">892</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search properties, agents, agencies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Types' },
                    { value: 'property', label: 'Properties' },
                    { value: 'agent', label: 'Agents' },
                    { value: 'agency', label: 'Agencies' },
                    { value: 'service', label: 'Services' },
                  ]}
                />
                <Select
                  value={sortFilter}
                  onChange={(e) => setSortFilter(e.target.value)}
                  options={[
                    { value: 'recent', label: 'Most Recent' },
                    { value: 'highest', label: 'Highest Rated' },
                    { value: 'most_reviews', label: 'Most Reviews' },
                  ]}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Entities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntities.map((entity, index) => (
            <motion.div
              key={entity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-xl transition-all cursor-pointer border-2 border-slate-200 hover:border-amber-500">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                      {entity.type === 'property' && <Building2 className="h-6 w-6" />}
                      {entity.type === 'agent' && <User className="h-6 w-6" />}
                      {entity.type === 'agency' && <Building2 className="h-6 w-6" />}
                      {entity.type === 'service' && <Award className="h-6 w-6" />}
                    </div>
                    <div className="flex-1">
                      <Badge 
                        text={entity.type.charAt(0).toUpperCase() + entity.type.slice(1)} 
                        variant="info" 
                        size="sm"
                        className="mb-2"
                      />
                      <h3 className="font-bold text-slate-900 line-clamp-2">{entity.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                        <MapPin className="h-4 w-4" />
                        {entity.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 text-amber-400 fill-current" />
                      <span className="text-2xl font-bold text-slate-900">{entity.rating}</span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">{entity.reviews} reviews</p>
                    </div>
                  </div>

                  <Button
                    onClick={() => setSelectedEntity(entity)}
                    variant="accent"
                    className="w-full"
                  >
                    View Reviews
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-amber-500" />
              How Our Review System Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3">
                  <Star className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Write Review</h3>
                <p className="text-sm text-slate-600">Share your experience with properties, agents, or services</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Verified Reviews</h3>
                <p className="text-sm text-slate-600">We verify reviews from actual customers for authenticity</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Build Trust</h3>
                <p className="text-sm text-slate-600">Help others make informed decisions with honest feedback</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}