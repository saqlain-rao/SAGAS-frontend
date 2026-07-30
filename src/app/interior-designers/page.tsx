'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, Search, MapPin, Star, Phone, Mail, Calendar, 
  Award, Filter, TrendingUp, CheckCircle, ChevronRight,
  Verified, Briefcase, Users, MessageCircle, Heart, Share2,
  DollarSign, Layers, FileText, Home, Lightbulb 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface InteriorDesigner {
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
  projectsCompleted: number;
  hourlyRate: number;
  locations: string[];
  qualifications: string[];
  certifications: string[];
  style: string;
  company?: string;
  verified: boolean;
  availability: 'available' | 'busy' | 'unavailable';
  portfolio: Project[];
}

interface Project {
  _id: string;
  title: string;
  description: string;
  location: string;
  year: number;
  budget: number;
  duration: string;
  style: string;
  images: string[];
}

export default function InteriorDesignersMarketplacePage() {
  const [designers, setDesigners] = useState<InteriorDesigner[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [styleFilter, setStyleFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedDesigner, setSelectedDesigner] = useState<InteriorDesigner | null>(null);

  useEffect(() => {
    fetchDesigners();
  }, []);

  const fetchDesigners = async () => {
    try {
      setLoading(true);
      const response = await api.get('/interior-designers', {
        params: {
          search: searchQuery,
          specialization: specializationFilter !== 'all' ? specializationFilter : undefined,
          style: styleFilter !== 'all' ? styleFilter : undefined,
          location: locationFilter !== 'all' ? locationFilter : undefined,
        }
      });
      setDesigners(response.data.data || mockDesigners);
    } catch (error) {
      toast.error('Failed to load interior designers');
      setDesigners(mockDesigners);
    } finally {
      setLoading(false);
    }
  };

  const mockDesigners: InteriorDesigner[] = [
    {
      _id: '1',
      name: 'Ayesha Malik',
      email: 'ayesha.malik@design.pk',
      phone: '+92 300 1234567',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: 'Award-winning interior designer with 12 years of experience in residential and commercial spaces. Specialized in modern minimalist design, luxury interiors, and sustainable design practices.',
      specializations: ['Residential Design', 'Commercial Design', 'Minimalist Design', 'Luxury Interiors'],
      experience: 12,
      rating: 4.8,
      reviews: 95,
      projectsCompleted: 38,
      hourlyRate: 3000,
      locations: ['Karachi', 'Lahore', 'Islamabad'],
      qualifications: ['BSc Interior Design', 'MSc Interior Architecture'],
      certifications: ['CID Certified', 'LEED AP Interior Design'],
      style: 'Modern Minimalist',
      company: 'Malik Design Studio',
      verified: true,
      availability: 'available',
      portfolio: [
        {
          _id: 'p1',
          title: 'DHA Phase 6 Luxury Villa',
          description: 'Complete interior design for 5 Kanal luxury villa',
          location: 'Karachi',
          year: 2023,
          budget: 15000000,
          duration: '3 months',
          style: 'Modern Luxury',
          images: [],
        },
      ],
    },
    {
      _id: '2',
      name: 'Sarah Hassan',
      email: 'sarah.hassan@design.pk',
      phone: '+92 321 7654321',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad44d0?w=400',
      bio: 'Interior designer specializing in contemporary and traditional Pakistani design. Expert in space planning, color consulting, and turnkey interior solutions for homes and offices.',
      specializations: ['Contemporary Design', 'Traditional Design', 'Space Planning', 'Color Consulting'],
      experience: 8,
      rating: 4.6,
      reviews: 67,
      projectsCompleted: 25,
      hourlyRate: 2500,
      locations: ['Lahore', 'Islamabad', 'Rawalpindi'],
      qualifications: ['BSc Interior Design', 'Diploma in Architecture'],
      certifications: ['Pakistani Design Council Member'],
      style: 'Contemporary',
      company: 'Hassan Interiors',
      verified: true,
      availability: 'available',
      portfolio: [],
    },
    {
      _id: '3',
      name: 'Fatima Khan',
      email: 'fatima.khan@design.pk',
      phone: '+92 333 9876543',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
      bio: 'Sustainable interior designer focused on eco-friendly materials, energy-efficient lighting, and biophilic design. Certified green building consultant with expertise in LEED certification.',
      specializations: ['Sustainable Design', 'Green Building', 'Eco-friendly Materials', 'Biophilic Design'],
      experience: 10,
      rating: 4.9,
      reviews: 112,
      projectsCompleted: 42,
      hourlyRate: 3500,
      locations: ['Karachi', 'Hyderabad', 'Quetta'],
      qualifications: ['BSc Interior Design', 'LEED AP BD+C'],
      certifications: ['WELL AP', 'Living Building Challenge'],
      style: 'Sustainable',
      company: 'Eco Interiors',
      verified: true,
      availability: 'busy',
      portfolio: [],
    },
  ];

  const specializations = [
    'Residential Design',
    'Commercial Design',
    'Minimalist Design',
    'Luxury Interiors',
    'Contemporary Design',
    'Traditional Design',
    'Space Planning',
    'Color Consulting',
    'Sustainable Design',
    'Green Building',
    'Industrial Design',
  ];

  const designStyles = [
    'Modern Minimalist',
    'Contemporary',
    'Traditional',
    'Luxury',
    'Sustainable',
    'Industrial',
    'Scandinavian',
    'Bohemian',
  ];

  const viewDesignerDetails = (designer: InteriorDesigner) => {
    setSelectedDesigner(designer);
    setShowDetailModal(true);
  };

  const getAvailabilityColor = (availability: string) => {
    const colors = {
      available: 'bg-green-100 text-green-700',
      busy: 'bg-amber-100 text-amber-700',
      unavailable: 'bg-red-100 text-red-700',
    };
    return colors[availability as keyof typeof colors] || colors.available;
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
                <Palette className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Interior Designers Marketplace</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Connect with professional interior designers for your dream spaces
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Verified Designers</p>
                  <p className="text-2xl font-bold text-slate-900">{designers.filter(d => d.verified).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <Home className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Projects Completed</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {designers.reduce((sum, d) => sum + d.projectsCompleted, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Average Rating</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {(designers.reduce((sum, d) => sum + d.rating, 0) / designers.length).toFixed(1)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Available Now</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {designers.filter(d => d.availability === 'available').length}
                  </p>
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
                    placeholder="Search designers by name, style..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Select
                  value={specializationFilter}
                  onChange={(e) => setSpecializationFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Specializations' },
                    ...specializations.map(spec => ({ value: spec, label: spec }))
                  ]}
                />
                <Select
                  value={styleFilter}
                  onChange={(e) => setStyleFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Styles' },
                    ...designStyles.map(style => ({ value: style, label: style }))
                  ]}
                />
                <Select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Locations' },
                    { value: 'Karachi', label: 'Karachi' },
                    { value: 'Lahore', label: 'Lahore' },
                    { value: 'Islamabad', label: 'Islamabad' },
                    { value: 'Rawalpindi', label: 'Rawalpindi' },
                  ]}
                />
                <Button onClick={fetchDesigners} variant="outline">
                  <Filter className="h-4 w-4 mr-2" /> Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Designers Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-96 animate-pulse bg-slate-200" />
            ))}
          </div>
        ) : designers.length === 0 ? (
          <Card className="text-center py-16">
            <Palette className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Designers Found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters or search criteria</p>
            <Button onClick={() => { setSearchQuery(''); setSpecializationFilter('all'); setStyleFilter('all'); setLocationFilter('all'); }} variant="accent">
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {designers.map((designer, index) => (
              <motion.div
                key={designer._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all border-2 border-slate-200 hover:border-amber-500">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative">
                        <img
                          src={designer.avatar}
                          alt={designer.name}
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        {designer.verified && (
                          <div className="absolute -bottom-2 -right-2 p-1.5 bg-amber-500 rounded-full">
                            <Verified className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-slate-900">{designer.name}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getAvailabilityColor(designer.availability)}`}>
                            {designer.availability.charAt(0).toUpperCase() + designer.availability.slice(1)}
                          </span>
                        </div>
                        {designer.company && (
                          <p className="text-sm text-slate-500">{designer.company}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-amber-400 fill-current" />
                            <span className="font-semibold text-slate-900">{designer.rating}</span>
                            <span className="text-sm text-slate-500">({designer.reviews})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">{designer.bio}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge text={designer.style} variant="accent" size="sm" />
                      {designer.specializations.slice(0, 1).map((spec) => (
                        <Badge key={spec} text={spec} variant="info" size="sm" />
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Briefcase className="h-4 w-4" />
                        <span>{designer.projectsCompleted} projects</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>{designer.experience} years exp</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <DollarSign className="h-4 w-4" />
                        <span>{designer.hourlyRate.toLocaleString()}/hr</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span>{designer.locations[0]}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => viewDesignerDetails(designer)} variant="accent" className="flex-1">
                        <FileText className="h-4 w-4 mr-1" /> View Profile
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Designer Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedDesigner(null); }}
        title={selectedDesigner?.name}
        size="xl"
      >
        {selectedDesigner && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-6">
              <div className="relative">
                <img
                  src={selectedDesigner.avatar}
                  alt={selectedDesigner.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                {selectedDesigner.verified && (
                  <div className="absolute -bottom-2 -right-2 p-2 bg-amber-500 rounded-full">
                    <Verified className="h-5 w-5 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900">{selectedDesigner.name}</h3>
                  {selectedDesigner.verified && (
                    <Badge text="Verified" variant="success" />
                  )}
                </div>
                {selectedDesigner.company && (
                  <p className="text-amber-600 font-semibold mb-2">{selectedDesigner.company}</p>
                )}
                <div className="flex items-center gap-4 text-slate-600">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="font-semibold">{selectedDesigner.rating}</span>
                    <span>({selectedDesigner.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedDesigner.experience} years experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <Button variant="accent" className="flex-1">
                <MessageCircle className="h-4 w-4 mr-2" /> Send Inquiry
              </Button>
              <Button variant="outline" className="flex-1">
                <Phone className="h-4 w-4 mr-2" /> Call Now
              </Button>
              <Button variant="outline" className="flex-1">
                <Heart className="h-4 w-4 mr-2" /> Save
              </Button>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{selectedDesigner.bio}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Design Style</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge text={selectedDesigner.style} variant="accent" />
                </CardContent>
              </Card>
            </div>

            {/* Specializations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Specializations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selectedDesigner.specializations.map((spec) => (
                    <Badge key={spec} text={spec} variant="outline" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Projects */}
            {selectedDesigner.portfolio.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedDesigner.portfolio.map((project) => (
                      <div key={project._id} className="p-4 bg-slate-50 rounded-lg">
                        <h4 className="font-semibold text-slate-900">{project.title}</h4>
                        <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {project.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {project.year}
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            {project.budget.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}