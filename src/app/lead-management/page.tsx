'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Phone, Mail, Building2, Calendar, Clock, 
  Filter, Search, Plus, CheckCircle, XCircle, AlertCircle,
  TrendingUp, Download, Share2, MoreVertical, MessageCircle,
  Eye, Ban, Trash2, Edit, Bell, FileText, User, MapPin
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  property?: {
    _id: string;
    title: string;
    price: number;
    city: string;
    area: string;
  };
  source: 'website' | 'phone' | 'referral' | 'social_media' | 'agent';
  status: 'new' | 'contacted' | 'interested' | 'negotiating' | 'converted' | 'lost';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  notes: string;
  followUpDate?: Date;
  assignedTo?: string;
  createdAt: Date;
  lastContacted?: Date;
  activities: Activity[];
}

interface Activity {
  _id: string;
  type: 'call' | 'email' | 'visit' | 'note' | 'status_change';
  description: string;
  createdAt: Date;
  createdBy: string;
}

export default function LeadManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyId: '',
    source: 'website',
    status: 'new',
    priority: 'medium',
    notes: '',
    followUpDate: '',
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await api.get('/leads', {
        params: {
          search: searchQuery,
          status: statusFilter !== 'all' ? statusFilter : undefined,
          source: sourceFilter !== 'all' ? sourceFilter : undefined,
          priority: priorityFilter !== 'all' ? priorityFilter : undefined,
        }
      });
      setLeads(response.data.data || mockLeads);
    } catch (error) {
      toast.error('Failed to load leads');
      setLeads(mockLeads);
    } finally {
      setLoading(false);
    }
  };

  const mockLeads: Lead[] = [
    {
      _id: '1',
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@email.com',
      phone: '+92 300 1234567',
      property: {
        _id: 'prop1',
        title: '5 Marla House in DHA Phase 6',
        price: 85000000,
        city: 'Karachi',
        area: 'DHA Phase 6',
      },
      source: 'website',
      status: 'interested',
      priority: 'high',
      notes: 'Interested in viewing the property this weekend',
      followUpDate: new Date('2024-02-01'),
      createdAt: new Date('2024-01-20'),
      lastContacted: new Date('2024-01-25'),
      activities: [],
    },
    {
      _id: '2',
      name: 'Fatima Ali',
      email: 'fatima.ali@email.com',
      phone: '+92 321 7654321',
      property: {
        _id: 'prop2',
        title: 'Apartment in Bahria Town',
        price: 28000000,
        city: 'Lahore',
        area: 'Bahria Town',
      },
      source: 'phone',
      status: 'contacted',
      priority: 'medium',
      notes: 'Called to inquire about 2-bedroom apartments',
      createdAt: new Date('2024-01-22'),
      activities: [],
    },
    {
      _id: '3',
      name: 'Muhammad Usman',
      email: 'usman@email.com',
      phone: '+92 333 9876543',
      property: {
        _id: 'prop3',
        title: 'Commercial Plot in Blue Area',
        price: 120000000,
        city: 'Islamabad',
        area: 'Blue Area',
      },
      source: 'referral',
      status: 'negotiating',
      priority: 'urgent',
      notes: 'Ready to make offer, discussing price',
      followUpDate: new Date('2024-01-28'),
      createdAt: new Date('2024-01-15'),
      lastContacted: new Date('2024-01-26'),
      activities: [],
    },
    {
      _id: '4',
      name: 'Sara Ahmed',
      email: 'sara@email.com',
      phone: '+92 300 5555555',
      source: 'social_media',
      status: 'new',
      priority: 'low',
      notes: 'Sent inquiry via Facebook',
      createdAt: new Date('2024-01-27'),
      activities: [],
    },
  ];

  const handleAddLead = async () => {
    try {
      const payload = {
        ...formData,
        followUpDate: formData.followUpDate ? new Date(formData.followUpDate) : undefined,
      };
      
      await api.post('/leads', payload);
      toast.success('Lead added successfully!');
      setShowAddModal(false);
      resetForm();
      fetchLeads();
    } catch (error) {
      toast.error('Failed to add lead');
    }
  };

  const updateLeadStatus = async (leadId: string, status: string) => {
    try {
      await api.patch(`/leads/${leadId}/status`, { status });
      toast.success('Lead status updated');
      fetchLeads();
    } catch (error) {
      toast.error('Failed to update lead status');
    }
  };

  const deleteLead = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    
    try {
      await api.delete(`/leads/${leadId}`);
      toast.success('Lead deleted successfully');
      fetchLeads();
    } catch (error) {
      toast.error('Failed to delete lead');
    }
  };

  const viewLeadDetails = (lead: Lead) => {
    setSelectedLead(lead);
    setShowDetailModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyId: '',
      source: 'website',
      status: 'new',
      priority: 'medium',
      notes: '',
      followUpDate: '',
    });
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-slate-100 text-slate-700',
      medium: 'bg-blue-100 text-blue-700',
      high: 'bg-amber-100 text-amber-700',
      urgent: 'bg-red-100 text-red-700',
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, string> = {
      new: 'success',
      contacted: 'info',
      qualified: 'accent',
      proposal: 'warning',
      negotiating: 'warning',
      won: 'success',
      lost: 'error',
    };
    return variants[status] || 'default';
  };

  const getSourceIcon = (source: string) => {
    const icons: Record<string, any> = {
      website: <Building2 className="h-4 w-4" />,
      phone: <Phone className="h-4 w-4" />,
      referral: <Users className="h-4 w-4" />,
      social_media: <Share2 className="h-4 w-4" />,
      agent: <User className="h-4 w-4" />,
    };
    return icons[source] || <Building2 className="h-4 w-4" />;
  };

  const columns = [
    {
      key: 'name' as const,
      title: 'Name',
      render: (value: string, row: Lead) => (
        <div>
          <p className="font-semibold text-slate-900">{value}</p>
          <p className="text-sm text-slate-500">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'phone' as const,
      title: 'Phone',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-slate-400" />
          <span className="text-slate-700">{value}</span>
        </div>
      ),
    },
    {
      key: 'property' as const,
      title: 'Property',
      render: (value: any) => (
        <div>
          <p className="text-sm font-medium text-slate-900 line-clamp-1">{value?.title || 'N/A'}</p>
          <p className="text-xs text-slate-500">{value?.city || ''}</p>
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
    {
      key: 'priority' as const,
      title: 'Priority',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(value)}`}>
          {value.charAt(0).toUpperCase() + value.slice(1)}
        </span>
      ),
    },
    {
      key: 'followUpDate' as const,
      title: 'Follow-up',
      render: (value: Date) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span className="text-slate-700">{value ? new Date(value).toLocaleDateString() : 'N/A'}</span>
        </div>
      ),
    },
  ];

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.phone.includes(searchQuery);
    
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const matchesSource = sourceFilter === 'all' || lead.source === sourceFilter;
    const matchesPriority = priorityFilter === 'all' || lead.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesSource && matchesPriority;
  });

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
                <Users className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Lead Management</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Track and manage property inquiries and potential customers
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Leads</p>
                  <p className="text-2xl font-bold text-slate-900">{leads.length}</p>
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
                  <p className="text-sm text-slate-500">Converted</p>
                  <p className="text-2xl font-bold text-slate-900">{leads.filter(l => l.status === 'converted').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Pending</p>
                  <p className="text-2xl font-bold text-slate-900">{leads.filter(l => ['new', 'contacted'].includes(l.status)).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-red-500/10 text-red-500">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Urgent</p>
                  <p className="text-2xl font-bold text-slate-900">{leads.filter(l => l.priority === 'urgent').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Bell className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Follow-ups</p>
                  <p className="text-2xl font-bold text-slate-900">{leads.filter(l => l.followUpDate).length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          </div>

        {/* Filters and Actions */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search leads..."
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
                    { value: 'new', label: 'New' },
                    { value: 'contacted', label: 'Contacted' },
                    { value: 'interested', label: 'Interested' },
                    { value: 'negotiating', label: 'Negotiating' },
                    { value: 'converted', label: 'Converted' },
                    { value: 'lost', label: 'Lost' },
                  ]}
                />
                <Select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Sources' },
                    { value: 'website', label: 'Website' },
                    { value: 'phone', label: 'Phone' },
                    { value: 'referral', label: 'Referral' },
                    { value: 'social_media', label: 'Social Media' },
                    { value: 'agent', label: 'Agent' },
                  ]}
                />
                <Select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Priorities' },
                    { value: 'low', label: 'Low' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'high', label: 'High' },
                    { value: 'urgent', label: 'Urgent' },
                  ]}
                />
                <Button onClick={() => { setShowAddModal(true); resetForm(); }} variant="accent">
                  <Plus className="h-4 w-4 mr-2" /> Add Lead
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads Display */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Card key={i} className="h-24 animate-pulse bg-slate-200" />
            ))}
          </div>
        ) : filteredLeads.length === 0 ? (
          <Card className="text-center py-16">
            <Users className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Leads Found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your filters or add a new lead</p>
            <Button onClick={() => { setShowAddModal(true); resetForm(); }} variant="accent">
              <Plus className="h-4 w-4 mr-2" /> Add First Lead
            </Button>
          </Card>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Contact</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Priority</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Source</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Created</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr 
                    key={lead._id}
                    onClick={() => viewLeadDetails(lead)}
                    className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{lead.name}</div>
                      {lead.property && (
                        <div className="text-sm text-slate-500">{lead.property.title}</div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm text-slate-600">{lead.email}</div>
                      <div className="text-sm text-slate-500">{lead.phone}</div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge 
                        text={lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                        variant={getStatusVariant(lead.status) as any}
                      />
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(lead.priority)}`}>
                        {lead.priority.charAt(0).toUpperCase() + lead.priority.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600">{lead.source}</td>
                    <td className="py-3 px-4 text-sm text-slate-600">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Lead Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => { setShowAddModal(false); resetForm(); }}
        title="Add New Lead"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
              <Input
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
              <Input
                placeholder="Phone number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
            <Input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Source</label>
              <Select
                value={formData.source}
                onChange={(e) => setFormData({...formData, source: e.target.value})}
                options={[
                  { value: 'website', label: 'Website' },
                  { value: 'phone', label: 'Phone' },
                  { value: 'referral', label: 'Referral' },
                  { value: 'social_media', label: 'Social Media' },
                  { value: 'agent', label: 'Agent' },
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Priority</label>
              <Select
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' },
                  { value: 'urgent', label: 'Urgent' },
                ]}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
            <Select
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={[
                { value: 'new', label: 'New' },
                { value: 'contacted', label: 'Contacted' },
                { value: 'interested', label: 'Interested' },
                { value: 'negotiating', label: 'Negotiating' },
                { value: 'converted', label: 'Converted' },
                { value: 'lost', label: 'Lost' },
              ]}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Follow-up Date</label>
            <Input
              type="date"
              value={formData.followUpDate}
              onChange={(e) => setFormData({...formData, followUpDate: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors"
              rows={3}
              placeholder="Add notes about this lead..."
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button onClick={handleAddLead} variant="accent" className="flex-1">
              Add Lead
            </Button>
            <Button onClick={() => { setShowAddModal(false); resetForm(); }} variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Lead Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedLead(null); }}
        title="Lead Details"
        size="xl"
      >
        {selectedLead && (
          <div className="space-y-6">
            {/* Lead Info */}
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center">
                <User className="h-8 w-8 text-slate-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900">{selectedLead.name}</h3>
                <div className="flex items-center gap-4 mt-2 text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{selectedLead.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{selectedLead.phone}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Badge 
                    text={selectedLead.status.charAt(0).toUpperCase() + selectedLead.status.slice(1)}
                    variant={getStatusVariant(selectedLead.status) as any}
                  />
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(selectedLead.priority)}`}>
                    {selectedLead.priority.charAt(0).toUpperCase() + selectedLead.priority.slice(1)}
                  </span>
                </div>
              </div>
            </div>

            {/* Property Info */}
            {selectedLead.property && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Building2 className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="font-semibold text-slate-900">{selectedLead.property.title}</p>
                      <p className="text-sm text-slate-500">{selectedLead.property.city} • {selectedLead.property.area}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" /> Send Message
              </Button>
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" /> Call
              </Button>
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" /> Update Status
              </Button>
              <Button variant="outline" size="sm" className="border-red-500 text-red-500">
                <Ban className="h-4 w-4 mr-2" /> Mark Lost
              </Button>
            </div>

            {/* Notes */}
            <div>
              <h4 className="font-bold text-slate-900 mb-2">Notes</h4>
              <p className="text-slate-600">{selectedLead.notes || 'No notes added'}</p>
            </div>

            {/* Timeline */}
            <div>
              <h4 className="font-bold text-slate-900 mb-2">Timeline</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  <span className="text-slate-600">Created: {new Date(selectedLead.createdAt).toLocaleDateString()}</span>
                </div>
                {selectedLead.lastContacted && (
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span className="text-slate-600">Last Contacted: {new Date(selectedLead.lastContacted).toLocaleDateString()}</span>
                  </div>
                )}
                {selectedLead.followUpDate && (
                  <div className="flex items-center gap-3 text-sm">
                    <Bell className="h-4 w-4 text-amber-500" />
                    <span className="text-slate-600">Follow-up: {new Date(selectedLead.followUpDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}