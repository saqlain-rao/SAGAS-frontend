'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, Clock, MapPin, User, Phone, Mail, 
  CheckCircle, XCircle, Plus, Filter, 
  Search, Video, MessageCircle, Info, RefreshCw, Home, Building2 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface VisitSchedule {
  _id: string;
  property: {
    _id: string;
    title: string;
    location: string;
    city: string;
    price: number;
    images: string[];
  };
  agent: {
    _id: string;
    name: string;
    phone: string;
    email: string;
    avatar: string;
  };
  visitor: {
    _id: string;
    name: string;
    phone: string;
    email: string;
  };
  scheduledDate: Date;
  scheduledTime: string;
  duration: number;
  visitType: 'in_person' | 'video_call' | 'virtual_tour';
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  notes?: string;
  confirmationCode: string;
  reminderSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface VisitStats {
  totalVisits: number;
  pendingVisits: number;
  confirmedVisits: number;
  completedVisits: number;
  cancelledVisits: number;
  upcomingVisits: number;
}

export default function VisitSchedulingPage() {
  const [visits, setVisits] = useState<VisitSchedule[]>([]);
  const [stats, setStats] = useState<VisitStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<VisitSchedule | null>(null);

  const [scheduleForm, setScheduleForm] = useState({
    propertyId: '',
    agentId: '',
    scheduledDate: '',
    scheduledTime: '',
    duration: 30,
    visitType: 'in_person',
    notes: '',
  });

  useEffect(() => {
    fetchVisits();
    fetchStats();
  }, []);

  const fetchVisits = async () => {
    try {
      setLoading(true);
      const response = await api.get('/visits', {
        params: {
          search: searchQuery,
          status: statusFilter !== 'all' ? statusFilter : undefined,
          visitType: typeFilter !== 'all' ? typeFilter : undefined,
        }
      });
      setVisits(response.data.data || mockVisits);
    } catch (error) {
      toast.error('Failed to load visits');
      setVisits(mockVisits);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get('/visits/stats');
      setStats(response.data.data || mockStats);
    } catch (error) {
      setStats(mockStats);
    }
  };

  const mockVisits: VisitSchedule[] = [
    {
      _id: '1',
      property: {
        _id: 'prop1',
        title: '5 Marla House in DHA Phase 6',
        location: 'DHA Phase 6',
        city: 'Karachi',
        price: 85000000,
        images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400'],
      },
      agent: {
        _id: 'agent1',
        name: 'Ahmed Khan',
        phone: '+92 300 1234567',
        email: 'ahmed.khan@agent.pk',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      },
      visitor: {
        _id: 'v1',
        name: 'Ali Hassan',
        phone: '+92 321 7654321',
        email: 'ali.hassan@email.com',
      },
      scheduledDate: new Date('2024-02-01'),
      scheduledTime: '14:00',
      duration: 30,
      visitType: 'in_person',
      status: 'confirmed',
      confirmationCode: 'VISIT-1234',
      reminderSent: true,
      createdAt: new Date('2024-01-25'),
      updatedAt: new Date('2024-01-26'),
    },
    {
      _id: '2',
      property: {
        _id: 'prop2',
        title: 'Apartment in Bahria Town',
        location: 'Bahria Town',
        city: 'Lahore',
        price: 28000000,
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400'],
      },
      agent: {
        _id: 'agent2',
        name: 'Sarah Ahmed',
        phone: '+92 321 7654321',
        email: 'sarah.ahmed@agent.pk',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      },
      visitor: {
        _id: 'v2',
        name: 'Fatima Ali',
        phone: '+92 333 9876543',
        email: 'fatima.ali@email.com',
      },
      scheduledDate: new Date('2024-02-05'),
      scheduledTime: '10:00',
      duration: 45,
      visitType: 'video_call',
      status: 'pending',
      confirmationCode: 'VISIT-5678',
      reminderSent: false,
      createdAt: new Date('2024-01-28'),
      updatedAt: new Date('2024-01-28'),
    },
    {
      _id: '3',
      property: {
        _id: 'prop3',
        title: 'Commercial Plot in Blue Area',
        location: 'Blue Area',
        city: 'Islamabad',
        price: 120000000,
        images: ['https://images.unsplash.com/photo-1574362828495-9e67e3b5a6c7?w=400'],
      },
      agent: {
        _id: 'agent3',
        name: 'Muhammad Usman',
        phone: '+92 333 9876543',
        email: 'muhammad.usman@agent.pk',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
      },
      visitor: {
        _id: 'v3',
        name: 'Kamran Ahmed',
        phone: '+92 300 5555555',
        email: 'kamran.ahmed@email.com',
      },
      scheduledDate: new Date('2024-01-20'),
      scheduledTime: '15:00',
      duration: 30,
      visitType: 'in_person',
      status: 'completed',
      confirmationCode: 'VISIT-9012',
      reminderSent: true,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
    },
  ];

  const mockStats: VisitStats = {
    totalVisits: 156,
    pendingVisits: 12,
    confirmedVisits: 8,
    completedVisits: 128,
    cancelledVisits: 8,
    upcomingVisits: 20,
  };

  const handleScheduleVisit = async () => {
    if (!scheduleForm.propertyId || !scheduleForm.scheduledDate || !scheduleForm.scheduledTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await api.post('/visits', scheduleForm);
      toast.success('Visit scheduled successfully!');
      setShowScheduleModal(false);
      setScheduleForm({
        propertyId: '',
        agentId: '',
        scheduledDate: '',
        scheduledTime: '',
        duration: 30,
        visitType: 'in_person',
        notes: '',
      });
      fetchVisits();
      fetchStats();
    } catch (error) {
      toast.error('Failed to schedule visit');
    }
  };

  const handleCancelVisit = async (visitId: string) => {
    if (!confirm('Are you sure you want to cancel this visit?')) return;
    
    try {
      await api.patch(`/visits/${visitId}/cancel`);
      toast.success('Visit cancelled successfully');
      fetchVisits();
      fetchStats();
    } catch (error) {
      toast.error('Failed to cancel visit');
    }
  };

  const handleConfirmVisit = async (visitId: string) => {
    try {
      await api.patch(`/visits/${visitId}/confirm`);
      toast.success('Visit confirmed successfully');
      fetchVisits();
      fetchStats();
    } catch (error) {
      toast.error('Failed to confirm visit');
    }
  };

  const handleCompleteVisit = async (visitId: string) => {
    try {
      await api.patch(`/visits/${visitId}/complete`);
      toast.success('Visit marked as completed');
      fetchVisits();
      fetchStats();
    } catch (error) {
      toast.error('Failed to complete visit');
    }
  };

  const viewVisitDetails = (visit: VisitSchedule) => {
    setSelectedVisit(visit);
    setShowDetailModal(true);
  };

  const getVisitTypeIcon = (type: string) => {
    const icons: Record<string, any> = {
      in_person: MapPin,
      video_call: Video,
      virtual_tour: MessageCircle,
    };
    return icons[type] || MapPin;
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, string> = {
      scheduled: 'default',
      confirmed: 'success',
      completed: 'success',
      cancelled: 'error',
      no_show: 'error',
    };
    return variants[status] || 'default';
  };

  const columns = [
    {
      key: 'property' as const,
      title: 'Property',
      render: (value: any, row: VisitSchedule) => (
        <div className="flex items-center gap-3">
          <img
            src={row.property.images[0]}
            alt={row.property.title}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div>
            <p className="font-semibold text-slate-900 line-clamp-1">{row.property.title}</p>
            <p className="text-sm text-slate-500">{row.property.city}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'scheduledDate' as const,
      title: 'Scheduled',
      render: (value: Date, row: VisitSchedule) => (
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span className="text-slate-700">{new Date(value).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Clock className="h-4 w-4 text-slate-400" />
            <span className="text-slate-700">{row.scheduledTime}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'visitType' as const,
      title: 'Type',
      render: (value: string) => {
        const Icon = getVisitTypeIcon(value);
        return (
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-slate-400" />
            <span className="text-slate-700">{value.replace('_', ' ')}</span>
          </div>
        );
      },
    },
    {
      key: 'agent' as const,
      title: 'Agent',
      render: (value: any) => (
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-400" />
          <span className="text-slate-700">{value.name}</span>
        </div>
      ),
    },
    {
      key: 'status' as const,
      title: 'Status',
      render: (value: string) => (
        <Badge 
          text={value.charAt(0).toUpperCase() + value.slice(1)}
          variant={getStatusVariant(value) as any}
        />
      ),
    },
  ];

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
                <Calendar className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Visit Scheduling</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Schedule and manage property visits with agents
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Visits</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.totalVisits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Pending</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.pendingVisits}</p>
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
                  <p className="text-sm text-slate-500">Confirmed</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.confirmedVisits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Info className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.completedVisits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500">
                  <XCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Cancelled</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.cancelledVisits}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-teal-500/10 text-teal-500">
                  <RefreshCw className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Upcoming</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.upcomingVisits}</p>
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
                    placeholder="Search visits..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Status' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'confirmed', label: 'Confirmed' },
                    { value: 'completed', label: 'Completed' },
                    { value: 'cancelled', label: 'Cancelled' },
                    { value: 'no_show', label: 'No Show' },
                  ]}
                />
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Types' },
                    { value: 'in_person', label: 'In Person' },
                    { value: 'video_call', label: 'Video Call' },
                    { value: 'virtual_tour', label: 'Virtual Tour' },
                  ]}
                />
                <Button onClick={() => setShowScheduleModal(true)} variant="accent">
                  <Plus className="h-4 w-4 mr-2" /> Schedule Visit
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visits Table */}
        {loading ? (
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-slate-200 rounded-xl animate-pulse" />
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Property</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Scheduled</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Agent</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((visit) => (
                  <tr 
                    key={visit._id}
                    onClick={() => viewVisitDetails(visit)}
                    className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={visit.property.images[0]}
                          alt={visit.property.title}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-slate-900 line-clamp-1">{visit.property.title}</p>
                          <p className="text-sm text-slate-500">{visit.property.city}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-700">{new Date(visit.scheduledDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="h-4 w-4 text-slate-400" />
                          <span className="text-slate-700">{visit.scheduledTime}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {(() => {
                          const Icon = getVisitTypeIcon(visit.visitType);
                          return <Icon className="h-4 w-4 text-slate-400" />;
                        })()}
                        <span className="text-slate-700">{visit.visitType.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-700">{visit.agent.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge 
                        text={visit.status.charAt(0).toUpperCase() + visit.status.slice(1)}
                        variant={getStatusVariant(visit.status) as any}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Schedule Modal */}
      <Modal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        title="Schedule Property Visit"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Property</label>
            <Select
              value={scheduleForm.propertyId}
              onChange={(e) => setScheduleForm({ ...scheduleForm, propertyId: e.target.value })}
              options={[
                { value: 'prop1', label: '5 Marla House in DHA Phase 6' },
                { value: 'prop2', label: 'Apartment in Bahria Town' },
                { value: 'prop3', label: 'Commercial Plot in Blue Area' },
              ]}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Agent</label>
            <Select
              value={scheduleForm.agentId}
              onChange={(e) => setScheduleForm({ ...scheduleForm, agentId: e.target.value })}
              options={[
                { value: 'agent1', label: 'Ahmed Khan' },
                { value: 'agent2', label: 'Sarah Ahmed' },
                { value: 'agent3', label: 'Muhammad Usman' },
              ]}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
              <Input
                type="date"
                value={scheduleForm.scheduledDate}
                onChange={(e) => setScheduleForm({ ...scheduleForm, scheduledDate: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Time</label>
              <Input
                type="time"
                value={scheduleForm.scheduledTime}
                onChange={(e) => setScheduleForm({ ...scheduleForm, scheduledTime: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (minutes)</label>
              <Select
                value={scheduleForm.duration.toString()}
                onChange={(e) => setScheduleForm({ ...scheduleForm, duration: parseInt(e.target.value) })}
                options={[
                  { value: '15', label: '15 minutes' },
                  { value: '30', label: '30 minutes' },
                  { value: '45', label: '45 minutes' },
                  { value: '60', label: '1 hour' },
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Visit Type</label>
              <Select
                value={scheduleForm.visitType}
                onChange={(e) => setScheduleForm({ ...scheduleForm, visitType: e.target.value as any })}
                options={[
                  { value: 'in_person', label: 'In Person' },
                  { value: 'video_call', label: 'Video Call' },
                  { value: 'virtual_tour', label: 'Virtual Tour' },
                ]}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors"
              rows={3}
              placeholder="Add any notes for the agent..."
              value={scheduleForm.notes}
              onChange={(e) => setScheduleForm({ ...scheduleForm, notes: e.target.value })}
            />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleScheduleVisit} variant="accent" className="flex-1">
              <Calendar className="h-4 w-4 mr-2" /> Schedule Visit
            </Button>
            <Button onClick={() => setShowScheduleModal(false)} variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedVisit(null); }}
        title="Visit Details"
        size="xl"
      >
        {selectedVisit && (
          <div className="space-y-6">
            {/* Property Info */}
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
              <img
                src={selectedVisit.property.images[0]}
                alt={selectedVisit.property.title}
                className="w-24 h-24 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900">{selectedVisit.property.title}</h3>
                <p className="text-slate-600">{selectedVisit.property.location}, {selectedVisit.property.city}</p>
                <p className="text-2xl font-black text-amber-600 mt-2">
                  {selectedVisit.property.price.toLocaleString()} PKR
                </p>
              </div>
            </div>

            {/* Visit Details */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-sm text-slate-500">Date</p>
                      <p className="font-semibold text-slate-900">{new Date(selectedVisit.scheduledDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-sm text-slate-500">Time</p>
                      <p className="font-semibold text-slate-900">{selectedVisit.scheduledTime}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    {getVisitTypeIcon(selectedVisit.visitType)({ className: 'h-5 w-5 text-amber-500' })}
                    <div>
                      <p className="text-sm text-slate-500">Type</p>
                      <p className="font-semibold text-slate-900">{selectedVisit.visitType.replace('_', ' ')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Info className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-sm text-slate-500">Duration</p>
                      <p className="font-semibold text-slate-900">{selectedVisit.duration} minutes</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Agent Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Agent Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <img
                    src={selectedVisit.agent.avatar}
                    alt={selectedVisit.agent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{selectedVisit.agent.name}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {selectedVisit.agent.phone}
                      </div>
                      <div className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {selectedVisit.agent.email}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Confirmation Code */}
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-sm text-amber-600">Confirmation Code</p>
                  <p className="text-xl font-bold text-amber-900">{selectedVisit.confirmationCode}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            {selectedVisit.status === 'pending' && (
              <div className="flex gap-3">
                <Button
                  onClick={() => handleConfirmVisit(selectedVisit._id)}
                  variant="accent"
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" /> Confirm Visit
                </Button>
                <Button
                  onClick={() => handleCancelVisit(selectedVisit._id)}
                  variant="outline"
                  className="flex-1 border-red-500 text-red-500"
                >
                  <XCircle className="h-4 w-4 mr-2" /> Cancel Visit
                </Button>
              </div>
            )}

            {selectedVisit.status === 'confirmed' && (
              <div className="flex gap-3">
                <Button
                  onClick={() => handleCompleteVisit(selectedVisit._id)}
                  variant="accent"
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" /> Mark as Completed
                </Button>
                <Button
                  onClick={() => handleCancelVisit(selectedVisit._id)}
                  variant="outline"
                  className="flex-1 border-red-500 text-red-500"
                >
                  <XCircle className="h-4 w-4 mr-2" /> Cancel Visit
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}