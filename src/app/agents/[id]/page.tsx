'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { 
  User, MapPin, Phone, Mail, Star, Building, Award, 
  Calendar, TrendingUp, MessageCircle, Heart, Share2, 
  CheckCircle, ShieldCheck, Briefcase, Clock, ChevronRight 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface AgentProfile {
  _id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  specializations: string[];
  experience: number;
  rating: number;
  reviews: number;
  propertiesSold: number;
  activeListings: number;
  responseTime: string;
  languages: string[];
  verified: boolean;
  agency?: {
    name: string;
    logo: string;
  };
  socialMedia?: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
  };
}

interface Review {
  _id: string;
  reviewer: string;
  rating: number;
  comment: string;
  date: string;
  property?: string;
}

export default function AgentProfilePage() {
  const params = useParams();
  const [agent, setAgent] = useState<AgentProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'about'>('portfolio');

  useEffect(() => {
    fetchAgentProfile();
  }, [params.id]);

  const fetchAgentProfile = async () => {
    try {
      setLoading(true);
      const [agentRes, reviewsRes, propertiesRes] = await Promise.all([
        api.get(`/agents/${params.id}`),
        api.get(`/agents/${params.id}/reviews`),
        api.get(`/agents/${params.id}/properties`),
      ]);
      
      setAgent(agentRes.data.data || mockAgent);
      setReviews(reviewsRes.data.data || mockReviews);
      setProperties(propertiesRes.data.data || []);
    } catch (error) {
      toast.error('Failed to load agent profile');
      setAgent(mockAgent);
      setReviews(mockReviews);
    } finally {
      setLoading(false);
    }
  };

  const mockAgent: AgentProfile = {
    _id: '1',
    name: 'Ahmed Khan',
    email: 'ahmed.khan@sagas.pk',
    phone: '+92 300 1234567',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    bio: 'Senior Real Estate Consultant with 12+ years of experience in the Pakistani property market. Specializing in luxury residential properties in DHA, Bahria Town, and Clifton areas. Committed to providing exceptional service and finding the perfect property for each client.',
    specializations: ['Luxury Homes', 'Commercial Properties', 'Investment Properties', 'DHA & Bahria Town'],
    experience: 12,
    rating: 4.8,
    reviews: 127,
    propertiesSold: 89,
    activeListings: 15,
    responseTime: '30 mins',
    languages: ['English', 'Urdu', 'Punjabi'],
    verified: true,
    agency: {
      name: 'Elite Real Estate',
      logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100',
    },
    socialMedia: {
      linkedin: 'https://linkedin.com/in/ahmedkhan',
      facebook: 'https://facebook.com/ahmedkhan',
    },
  };

  const mockReviews: Review[] = [
    {
      _id: '1',
      reviewer: 'Sarah Ahmed',
      rating: 5,
      comment: 'Ahmed was exceptional in helping us find our dream home in DHA Phase 6. His knowledge of the market and negotiation skills were outstanding.',
      date: '2024-01-15',
      property: 'Luxury Villa in DHA Phase 6',
    },
    {
      _id: '2',
      reviewer: 'Muhammad Ali',
      rating: 4,
      comment: 'Professional and responsive. Found us a great commercial property within our budget. Highly recommended.',
      date: '2024-01-10',
      property: 'Commercial Office in Clifton',
    },
    {
      _id: '3',
      reviewer: 'Fatima Hassan',
      rating: 5,
      comment: 'Best real estate experience I\'ve had. Ahmed handled everything from property search to documentation perfectly.',
      date: '2024-01-05',
      property: 'Apartment in Bahria Town',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading agent profile...</p>
        </div>
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="text-center py-16">
          <User className="h-16 w-16 mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Agent Not Found</h3>
          <p className="text-slate-500">The agent profile you're looking for doesn't exist.</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="relative">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-amber-500 shadow-2xl"
              />
              {agent.verified && (
                <div className="absolute -bottom-2 -right-2 p-2 bg-amber-500 rounded-full">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-black">{agent.name}</h1>
                {agent.verified && (
                  <Badge text="Verified" variant="success" />
                )}
              </div>
              {agent.agency && (
                <p className="text-amber-400 font-semibold mb-2">{agent.agency.name}</p>
              )}
              <div className="flex items-center gap-4 text-slate-300 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber-400 fill-current" />
                  <span className="font-semibold">{agent.rating}</span>
                  <span className="text-sm">({agent.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building className="h-4 w-4" />
                  <span className="text-sm">{agent.propertiesSold} properties sold</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Response: {agent.responseTime}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {agent.specializations.slice(0, 3).map((spec) => (
                  <Badge key={spec} text={spec} variant="info" size="sm" />
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                <Heart className="h-4 w-4 mr-2" /> Save
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
              <Button variant="accent" className="bg-amber-500 hover:bg-amber-600">
                <MessageCircle className="h-4 w-4 mr-2" /> Contact
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-amber-500" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="font-semibold text-slate-900">{agent.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-semibold text-slate-900">{agent.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="font-semibold text-slate-900">Karachi, Pakistan</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Experience</p>
                    <p className="font-semibold text-slate-900">{agent.experience} years</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Languages</p>
                    <p className="font-semibold text-slate-900">{agent.languages.join(', ')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  Performance Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Properties Sold</span>
                  <span className="font-bold text-slate-900">{agent.propertiesSold}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Active Listings</span>
                  <span className="font-bold text-slate-900">{agent.activeListings}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Response Rate</span>
                  <span className="font-bold text-green-600">98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Average Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="font-bold text-slate-900">{agent.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-slate-200">
              {[
                { key: 'portfolio', label: 'Portfolio', icon: Building },
                { key: 'reviews', label: 'Reviews', icon: Star },
                { key: 'about', label: 'About', icon: User },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex items-center gap-2 px-4 py-3 font-semibold transition-all ${
                      activeTab === tab.key
                        ? 'text-amber-600 border-b-2 border-amber-500'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            {activeTab === 'portfolio' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Agent's Portfolio</h2>
                {properties.length === 0 ? (
                  <Card className="text-center py-16">
                    <Building className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Properties Listed</h3>
                    <p className="text-slate-500">This agent doesn't have any active listings.</p>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            )}

            {activeTab === 'reviews' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Client Reviews</h2>
                <div className="space-y-4">
                  {reviews.map((review, index) => (
                    <motion.div
                      key={review._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center">
                                <User className="h-6 w-6 text-slate-400" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-slate-900">{review.reviewer}</h3>
                                <p className="text-sm text-slate-500">{review.date}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? 'text-amber-400 fill-current'
                                      : 'text-slate-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-600 mb-3">{review.comment}</p>
                          {review.property && (
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <Building className="h-4 w-4" />
                              <span>{review.property}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">About {agent.name}</h2>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-slate-600 leading-relaxed mb-6">{agent.bio}</p>
                    
                    <h3 className="font-bold text-slate-900 mb-3">Specializations</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {agent.specializations.map((spec) => (
                        <Badge key={spec} text={spec} variant="outline" />
                      ))}
                    </div>

                    <h3 className="font-bold text-slate-900 mb-3">Agency</h3>
                    {agent.agency && (
                      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                        <img
                          src={agent.agency.logo}
                          alt={agent.agency.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-slate-900">{agent.agency.name}</p>
                          <p className="text-sm text-slate-500">Premium Real Estate Agency</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}