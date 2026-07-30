'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { 
  Building2, MapPin, Phone, Mail, Star, Users, 
  Award, Calendar, TrendingUp, MessageCircle, Heart, Share2, 
  CheckCircle, ShieldCheck, Briefcase, Clock, ChevronRight,
  Linkedin, Facebook, Twitter, Globe, FileText 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { PropertyCard } from '@/components/property/PropertyCard';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface AgencyProfile {
  _id: string;
  name: string;
  logo: string;
  email: string;
  phone: string;
  website?: string;
  bio: string;
  establishedYear: number;
  specializations: string[];
  totalProperties: number;
  activeListings: number;
  soldProperties: number;
  rating: number;
  reviews: number;
  responseTime: string;
  isVerified: boolean;
  locations: string[];
  socialMedia?: {
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    website?: string;
  };
  staff: {
    _id: string;
    name: string;
    role: string;
    email: string;
    phone: string;
    avatar: string;
    experience: number;
    rating: number;
  }[];
  featuredProperties: any[];
}

interface Review {
  _id: string;
  reviewer: string;
  rating: number;
  comment: string;
  date: string;
  property?: string;
  agent?: string;
}

export default function AgencyProfilePage() {
  const params = useParams();
  const [agency, setAgency] = useState<AgencyProfile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'portfolio' | 'staff' | 'reviews' | 'about'>('portfolio');

  useEffect(() => {
    fetchAgencyProfile();
  }, [params.id]);

  const fetchAgencyProfile = async () => {
    try {
      setLoading(true);
      const [agencyRes, reviewsRes] = await Promise.all([
        api.get(`/agencies/${params.id}`),
        api.get(`/agencies/${params.id}/reviews`),
      ]);
      
      setAgency(agencyRes.data.data || mockAgency);
      setReviews(reviewsRes.data.data || mockReviews);
    } catch (error) {
      toast.error('Failed to load agency profile');
      setAgency(mockAgency);
      setReviews(mockReviews);
    } finally {
      setLoading(false);
    }
  };

  const mockAgency: AgencyProfile = {
    _id: '1',
    name: 'Elite Real Estate',
    logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
    email: 'info@eliterealestate.pk',
    phone: '+92 21 34328888',
    website: 'https://eliterealestate.pk',
    bio: 'Elite Real Estate has been serving Pakistan\'s real estate market since 2005. With offices in Karachi, Lahore, and Islamabad, we specialize in luxury residential properties, commercial real estate, and investment consulting. Our team of 50+ certified agents has helped over 5,000 clients find their dream properties.',
    establishedYear: 2005,
    specializations: ['Luxury Homes', 'Commercial Properties', 'Investment Properties', 'DHA & Bahria Town', 'Real Estate Consulting'],
    totalProperties: 1200,
    activeListings: 45,
    soldProperties: 1155,
    rating: 4.7,
    reviews: 234,
    responseTime: '1 hour',
    isVerified: true,
    locations: ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'],
    socialMedia: {
      linkedin: 'https://linkedin.com/company/eliterealestate',
      facebook: 'https://facebook.com/eliterealestate',
      twitter: 'https://twitter.com/eliterealestate',
      website: 'https://eliterealestate.pk',
    },
    staff: [
      {
        _id: 'staff1',
        name: 'Ahmed Khan',
        role: 'Senior Consultant',
        email: 'ahmed.khan@eliterealestate.pk',
        phone: '+92 300 1234567',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        experience: 12,
        rating: 4.8,
      },
      {
        _id: 'staff2',
        name: 'Sarah Ahmed',
        role: 'Property Manager',
        email: 'sarah.ahmed@eliterealestate.pk',
        phone: '+92 321 7654321',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
        experience: 8,
        rating: 4.6,
      },
      {
        _id: 'staff3',
        name: 'Muhammad Ali',
        role: 'Sales Agent',
        email: 'muhammad.ali@eliterealestate.pk',
        phone: '+92 333 9876543',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
        experience: 5,
        rating: 4.5,
      },
    ],
    featuredProperties: [],
  };

  const mockReviews: Review[] = [
    {
      _id: '1',
      reviewer: 'Kamran Ahmed',
      rating: 5,
      comment: 'Elite Real Estate helped us find our dream home in DHA Phase 6. Their team was professional, responsive, and knowledgeable. Highly recommended!',
      date: '2024-01-20',
      agent: 'Ahmed Khan',
    },
    {
      _id: '2',
      reviewer: 'Ayesha Hassan',
      rating: 4,
      comment: 'Excellent service throughout the buying process. Sarah was particularly helpful in coordinating viewings and documentation.',
      date: '2024-01-15',
      agent: 'Sarah Ahmed',
    },
    {
      _id: '3',
      reviewer: 'Ali Naqvi',
      rating: 5,
      comment: 'Best real estate experience I\'ve had in Pakistan. The team\'s knowledge of DHA and Bahria Town markets is unmatched.',
      date: '2024-01-10',
      agent: 'Ahmed Khan',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600">Loading agency profile...</p>
        </div>
      </div>
    );
  }

  if (!agency) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="text-center py-16">
          <Building2 className="h-16 w-16 mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Agency Not Found</h3>
          <p className="text-slate-500">The agency profile you're looking for doesn't exist.</p>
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
                src={agency.logo}
                alt={agency.name}
                className="w-32 h-32 rounded-2xl object-cover border-4 border-amber-500 shadow-2xl"
              />
              {agency.isVerified && (
                <div className="absolute -bottom-2 -right-2 p-2 bg-amber-500 rounded-full">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-black">{agency.name}</h1>
                {agency.isVerified && (
                  <Badge text="Verified Agency" variant="success" />
                )}
              </div>
              <p className="text-amber-400 font-semibold mb-2">Established {agency.establishedYear}</p>
              <div className="flex items-center gap-4 text-slate-300 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-amber-400 fill-current" />
                  <span className="font-semibold">{agency.rating}</span>
                  <span className="text-sm">({agency.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  <span className="text-sm">{agency.totalProperties} properties sold</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Response: {agency.responseTime}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {agency.specializations.slice(0, 3).map((spec) => (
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
                <MessageCircle className="h-4 w-4 mr-2" /> Contact Agency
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
                  <Building2 className="h-5 w-5 text-amber-500" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="font-semibold text-slate-900">{agency.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-semibold text-slate-900">{agency.email}</p>
                  </div>
                </div>
                {agency.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-500">Website</p>
                      <a href={agency.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
                        {agency.website}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Locations</p>
                    <p className="font-semibold text-slate-900">{agency.locations.join(', ')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-amber-500" />
                  Performance Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Properties Sold</span>
                  <span className="font-bold text-slate-900">{agency.soldProperties}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Active Listings</span>
                  <span className="font-bold text-slate-900">{agency.activeListings}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Total Staff</span>
                  <span className="font-bold text-slate-900">{agency.staff.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Years in Business</span>
                  <span className="font-bold text-slate-900">{new Date().getFullYear() - agency.establishedYear}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Average Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="font-bold text-slate-900">{agency.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-amber-500" />
                  Key Team Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agency.staff.slice(0, 3).map((staff) => (
                    <div key={staff._id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <img
                        src={staff.avatar}
                        alt={staff.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900">{staff.name}</p>
                        <p className="text-sm text-slate-500">{staff.role}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400 fill-current" />
                        <span className="text-sm font-semibold text-slate-700">{staff.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {agency.staff.length > 3 && (
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    View All {agency.staff.length} Staff
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-slate-200">
              {[
                { key: 'portfolio', label: 'Portfolio', icon: Building2 },
                { key: 'staff', label: 'Team', icon: Users },
                { key: 'reviews', label: 'Reviews', icon: Star },
                { key: 'about', label: 'About', icon: FileText },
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
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Agency Portfolio</h2>
                {agency.featuredProperties.length === 0 ? (
                  <Card className="text-center py-16">
                    <Building2 className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No Properties Listed</h3>
                    <p className="text-slate-500">This agency doesn't have any active listings.</p>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {agency.featuredProperties.map((property, index) => (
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

            {activeTab === 'staff' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {agency.staff.map((staff, index) => (
                    <motion.div
                      key={staff._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <img
                              src={staff.avatar}
                              alt={staff.name}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="font-bold text-slate-900">{staff.name}</h3>
                              <p className="text-sm text-slate-500">{staff.role}</p>
                              <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                                <div className="flex items-center gap-1">
                                  <Briefcase className="h-4 w-4" />
                                  <span>{staff.experience} years exp</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 text-amber-400 fill-current" />
                                  <span>{staff.rating}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-4">
                            <Button variant="outline" size="sm" className="flex-1">
                              <MessageCircle className="h-4 w-4 mr-1" /> Contact
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <FileText className="h-4 w-4 mr-1" /> Profile
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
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
                                <Users className="h-6 w-6 text-slate-400" />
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
                          {review.agent && (
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <Users className="h-4 w-4" />
                              <span>Worked with: {review.agent}</span>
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
                <h2 className="text-2xl font-bold text-slate-900 mb-6">About {agency.name}</h2>
                <Card>
                  <CardContent className="p-6">
                    <p className="text-slate-600 leading-relaxed mb-6">{agency.bio}</p>
                    
                    <h3 className="font-bold text-slate-900 mb-3">Specializations</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {agency.specializations.map((spec) => (
                        <Badge key={spec} text={spec} variant="outline" />
                      ))}
                    </div>

                    <h3 className="font-bold text-slate-900 mb-3">Our Locations</h3>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {agency.locations.map((location) => (
                        <Badge key={location} text={location} variant="info" />
                      ))}
                    </div>

                    <h3 className="font-bold text-slate-900 mb-3">Social Media</h3>
                    <div className="flex gap-3">
                      {agency.socialMedia?.linkedin && (
                        <a href={agency.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                          <Linkedin className="h-5 w-5 text-slate-600" />
                        </a>
                      )}
                      {agency.socialMedia?.facebook && (
                        <a href={agency.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                          <Facebook className="h-5 w-5 text-slate-600" />
                        </a>
                      )}
                      {agency.socialMedia?.twitter && (
                        <a href={agency.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                          <Twitter className="h-5 w-5 text-slate-600" />
                        </a>
                      )}
                      {agency.socialMedia?.website && (
                        <a href={agency.socialMedia.website} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                          <Globe className="h-5 w-5 text-slate-600" />
                        </a>
                      )}
                    </div>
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