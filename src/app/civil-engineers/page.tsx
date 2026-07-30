'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  HardHat, Search, MapPin, Star, Phone, Mail, Calendar, 
  Award, Filter, TrendingUp, Building2, CheckCircle, 
  ChevronRight, Verified, Briefcase, Users, MessageCircle,
  Heart, Share2, DollarSign, Layers, FileText 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface CivilEngineer {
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
  company?: string;
  licenseNumber?: string;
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
  images: string[];
}

export default function CivilEngineersMarketplacePage() {
  const [engineers, setEngineers] = useState<CivilEngineer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedEngineer, setSelectedEngineer] = useState<CivilEngineer | null>(null);

  useEffect(() => {
    fetchEngineers();
  }, []);

  const fetchEngineers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/civil-engineers', {
        params: {
          search: searchQuery,
          specialization: specializationFilter !== 'all' ? specializationFilter : undefined,
          location: locationFilter !== 'all' ? locationFilter : undefined,
        }
      });
      setEngineers(response.data.data || mockEngineers);
    } catch (error) {
      toast.error('Failed to load civil engineers');
      setEngineers(mockEngineers);
    } finally {
      setLoading(false);
    }
  };

  const mockEngineers: CivilEngineer[] = [
    {
      _id: '1',
      name: 'Dr. Ali Hassan',
      email: 'ali.hassan@engineers.pk',
      phone: '+92 300 1234567',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Senior Civil Engineer with 18 years of experience in structural engineering, project management, and infrastructure development. Specialized in high-rise buildings and complex commercial projects.',
      specializations: ['Structural Engineering', 'Project Management', 'Infrastructure', 'High-rise Buildings'],
      experience: 18,
      rating: 4.9,
      reviews: 127,
      projectsCompleted: 45,
      hourlyRate: 5000,
      locations: ['Karachi', 'Lahore', 'Islamabad'],
      qualifications: ['BSc Civil Engineering', 'MSc Structural Engineering', 'PE (Pakistan)'],
      certifications: ['PPEC Licensed', 'ISO 9001 Lead Auditor', 'LEED AP'],
      company: 'Hassan Engineering Consultants',
      licenseNumber: 'PPEC-12345',
      verified: true,
      availability: 'available',
      portfolio: [
        {
          _id: 'p1',
          title: 'Karachi Tower Complex',
          description: 'Structural design and supervision for 30-story commercial complex',
          location: 'Karachi',
          year: 2023,
          budget: 2500000000,
          duration: '24 months',
          images: [],
        },
      ],
    },
    {
      _id: '2',
      name: 'Sarah Malik',
      email: 'sarah.malik@engineers.pk',
      phone: '+92 321 7654321',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Civil Engineer specializing in residential construction, renovation projects, and sustainable building practices. Expert in modern construction techniques and green building certifications.',
      specializations: ['Residential Construction', 'Renovation', 'Sustainable Design', 'Green Building'],
      experience: 12,
      rating: 4.7,
      reviews: 89,
      projectsCompleted: 32,
      hourlyRate: 3500,
      locations: ['Lahore', 'Islamabad', 'Rawalpindi'],
      qualifications: ['BSc Civil Engineering', 'MSc Construction Management'],
      certifications: ['LEED Green Associate', 'BEC Certified'],
      company: 'Malik Builders',
      licenseNumber: 'PPEC-67890',
      verified: true,
      availability: 'available',
      portfolio: [],
    },
    {
      _id: '3',
      name: 'Muhammad Usman',
      email: 'usman@engineers.pk',
      phone: '+92 333 9876543',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
      bio: 'Infrastructure specialist with 15 years of experience in road construction, bridge engineering, and urban development projects. Worked on major government and private sector projects.',
      specializations: ['Infrastructure', 'Road Construction', 'Bridge Engineering', 'Urban Development'],
      experience: 15,
      rating: 4.8,
      reviews: 156,
      projectsCompleted: 28,
      hourlyRate: 4500,
      locations: ['Karachi', 'Hyderabad', 'Sukkur'],
      qualifications: ['BSc Civil Engineering', 'MSc Infrastructure Engineering'],
      certifications: ['NHA Certified', 'FWD Certified'],
      company: 'Usman Infrastructure',
      licenseNumber: 'PPEC-54321',
      verified: true,
      availability: 'busy',
      portfolio: [],
    },
    ];

  const specializations = [
    'Structural Engineering',
    'Project Management',
    'Infrastructure',
    'Residential Construction',
    'Commercial Construction',
    'Road Construction',
    'Bridge Engineering',
    'Urban Development',
    'Sustainable Design',
    'Green Building',
    'Renovation',
  ];

  const viewEngineerDetails = (engineer: CivilEngineer) => {
    setSelectedEngineer(engineer);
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
                <HardHat className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Civil Engineers Marketplace</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Connect with certified civil engineers for your construction projects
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
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Verified Engineers</p>
                  <p className="text-2xl font-bold text-slate-900">{engineers.filter(e => e.verified).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Projects Completed</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {engineers.reduce((sum, e) => sum + e.projectsCompleted, 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Average Rating</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {(engineers.reduce((sum, e) => sum + e.rating, 0) / engineers.length).toFixed(1)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Available Now</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {engineers.filter(e => e.availability === 'available').length}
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
                    placeholder="Search engineers by name, specialization..."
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
                <Button onClick={fetchEngineers} variant="outline">
                  <Filter className="h-4 w-4 mr-2" /> Apply Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Engineers Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-96 animate-pulse bg-slate-200" />
            ))}
          </div>
        ) : engineers.length === 0 ? (
          <Card className="text-center py-16">
            <HardHat className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Engineers Found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters or search criteria</p>
            <Button onClick={() => { setSearchQuery(''); setSpecializationFilter('all'); setLocationFilter('all'); }} variant="accent">
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineers.map((engineer, index) => (
              <motion.div
                key={engineer._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-all border-2 border-slate-200 hover:border-amber-500">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative">
                        <img
                          src={engineer.avatar}
                          alt={engineer.name}
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        {engineer.verified && (
                          <div className="absolute -bottom-2 -right-2 p-1.5 bg-amber-500 rounded-full">
                            <Verified className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-slate-900">{engineer.name}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getAvailabilityColor(engineer.availability)}`}>
                            {engineer.availability.charAt(0).toUpperCase() + engineer.availability.slice(1)}
                          </span>
                        </div>
                        {engineer.company && (
                          <p className="text-sm text-slate-500">{engineer.company}</p>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-amber-400 fill-current" />
                            <span className="font-semibold text-slate-900">{engineer.rating}</span>
                            <span className="text-sm text-slate-500">({engineer.reviews})</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-2 mb-4">{engineer.bio}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {engineer.specializations.slice(0, 2).map((spec) => (
                        <Badge key={spec} text={spec} variant="info" size="sm" />
                      ))}
                      {engineer.specializations.length > 2 && (
                        <Badge text={`+${engineer.specializations.length - 2} more`} variant="default" size="sm" />
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center gap-1 text-slate-600">
                        <Briefcase className="h-4 w-4" />
                        <span>{engineer.projectsCompleted} projects</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>{engineer.experience} years exp</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <DollarSign className="h-4 w-4" />
                        <span>{engineer.hourlyRate.toLocaleString()}/hr</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span>{engineer.locations[0]}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => viewEngineerDetails(engineer)} variant="accent" className="flex-1">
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

      {/* Engineer Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedEngineer(null); }}
        title={selectedEngineer?.name}
        size="xl"
      >
        {selectedEngineer && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start gap-6">
              <div className="relative">
                <img
                  src={selectedEngineer.avatar}
                  alt={selectedEngineer.name}
                  className="w-24 h-24 rounded-xl object-cover"
                />
                {selectedEngineer.verified && (
                  <div className="absolute -bottom-2 -right-2 p-2 bg-amber-500 rounded-full">
                    <Verified className="h-5 w-5 text-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-slate-900">{selectedEngineer.name}</h3>
                  {selectedEngineer.verified && (
                    <Badge text="Verified" variant="success" />
                  )}
                </div>
                {selectedEngineer.company && (
                  <p className="text-amber-600 font-semibold mb-2">{selectedEngineer.company}</p>
                )}
                <div className="flex items-center gap-4 text-slate-600">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-current" />
                    <span className="font-semibold">{selectedEngineer.rating}</span>
                    <span>({selectedEngineer.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{selectedEngineer.experience} years experience</span>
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
                  <p className="text-slate-600">{selectedEngineer.bio}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Qualifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {selectedEngineer.qualifications.map((qual) => (
                      <li key={qual} className="flex items-center gap-2 text-slate-600">
                        <Award className="h-4 w-4 text-amber-500" />
                        {qual}
                      </li>
                    ))}
                  </ul>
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
                  {selectedEngineer.specializations.map((spec) => (
                    <Badge key={spec} text={spec} variant="outline" />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Projects */}
            {selectedEngineer.portfolio.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedEngineer.portfolio.map((project) => (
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