'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, Upload, FileText, CheckCircle, 
  Clock, XCircle, Send, Eye, Download, Search, Filter,
  Award, Building2, User, HardHat, Palette, Info, Phone, Mail,
  MapPin, Calendar, TrendingUp, BarChart3, RefreshCw, X 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface VerificationRequest {
  _id: string;
  vendorId: string;
  vendorName: string;
  vendorType: 'agent' | 'agency' | 'civil_engineer' | 'interior_designer';
  documents: Document[];
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'requires_info';
  submittedAt: Date;
  reviewedAt?: Date;
  reviewedBy?: string;
  rejectionReason?: string;
  notes?: string;
}

interface Document {
  _id: string;
  type: 'cnic' | 'license' | 'degree' | 'experience' | 'portfolio' | 'tax_return' | 'bank_statement';
  name: string;
  url: string;
  status: 'pending' | 'verified' | 'rejected';
  uploadedAt: Date;
}

interface VendorStats {
  totalRequests: number;
  pendingRequests: number;
  approvedRequests: number;
  rejectedRequests: number;
  monthlyTrend: number;
}

export default function VendorVerificationPage() {
  const [requests, setRequests] = useState<VerificationRequest[]>([]);
  const [stats, setStats] = useState<VendorStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<VerificationRequest | null>(null);

  const [uploadForm, setUploadForm] = useState({
    vendorType: 'agent',
    documents: [] as File[],
  });

  useEffect(() => {
    fetchRequests();
    fetchStats();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const response = await api.get('/verification/requests', {
        params: {
          search: searchQuery,
          status: statusFilter !== 'all' ? statusFilter : undefined,
          vendorType: typeFilter !== 'all' ? typeFilter : undefined,
        }
      });
      setRequests(response.data.data || mockRequests);
    } catch (error) {
      toast.error('Failed to load verification requests');
      setRequests(mockRequests);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await api.get('/verification/stats');
      setStats(response.data.data || mockStats);
    } catch (error) {
      setStats(mockStats);
    }
  };

  const mockRequests: VerificationRequest[] = [
    {
      _id: '1',
      vendorId: 'v1',
      vendorName: 'Ahmed Khan',
      vendorType: 'agent',
      documents: [
        {
          _id: 'd1',
          type: 'cnic',
          name: 'CNIC Front.pdf',
          url: '#',
          status: 'verified',
          uploadedAt: new Date('2024-01-20'),
        },
        {
          _id: 'd2',
          type: 'license',
          name: 'Real Estate License.pdf',
          url: '#',
          status: 'verified',
          uploadedAt: new Date('2024-01-20'),
        },
      ],
      status: 'approved',
      submittedAt: new Date('2024-01-20'),
      reviewedAt: new Date('2024-01-21'),
      reviewedBy: 'Admin',
    },
    {
      _id: '2',
      vendorId: 'v2',
      vendorName: 'Elite Real Estate',
      vendorType: 'agency',
      documents: [
        {
          _id: 'd3',
          type: 'license',
          name: 'Company Registration.pdf',
          url: '#',
          status: 'pending',
          uploadedAt: new Date('2024-01-22'),
        },
        {
          _id: 'd4',
          type: 'tax_return',
          name: 'Tax Return 2023.pdf',
          url: '#',
          status: 'pending',
          uploadedAt: new Date('2024-01-22'),
        },
      ],
      status: 'under_review',
      submittedAt: new Date('2024-01-22'),
    },
    {
      _id: '3',
      vendorId: 'v3',
      vendorName: 'Dr. Ali Hassan',
      vendorType: 'civil_engineer',
      documents: [
        {
          _id: 'd5',
          type: 'degree',
          name: 'Civil Engineering Degree.pdf',
          url: '#',
          status: 'verified',
          uploadedAt: new Date('2024-01-18'),
        },
        {
          _id: 'd6',
          type: 'license',
          name: 'PEC License.pdf',
          url: '#',
          status: 'pending',
          uploadedAt: new Date('2024-01-18'),
        },
      ],
      status: 'pending',
      submittedAt: new Date('2024-01-18'),
    },
    {
      _id: '4',
      vendorId: 'v4',
      vendorName: 'Sarah Malik',
      vendorType: 'interior_designer',
      documents: [
        {
          _id: 'd7',
          type: 'portfolio',
          name: 'Portfolio.pdf',
          url: '#',
          status: 'rejected',
          uploadedAt: new Date('2024-01-15'),
        },
      ],
      status: 'rejected',
      submittedAt: new Date('2024-01-15'),
      reviewedAt: new Date('2024-01-16'),
      reviewedBy: 'Admin',
      rejectionReason: 'Portfolio does not meet quality standards',
    },
  ];

  const mockStats: VendorStats = {
    totalRequests: 234,
    pendingRequests: 45,
    approvedRequests: 178,
    rejectedRequests: 11,
    monthlyTrend: 12,
  };

  const handleApprove = async (requestId: string) => {
    try {
      await api.patch(`/verification/requests/${requestId}/approve`);
      toast.success('Verification request approved');
      fetchRequests();
      fetchStats();
    } catch (error) {
      toast.error('Failed to approve request');
    }
  };

  const handleReject = async (requestId: string, reason: string) => {
    try {
      await api.patch(`/verification/requests/${requestId}/reject`, { reason });
      toast.success('Verification request rejected');
      fetchRequests();
      fetchStats();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const handleRequestInfo = async (requestId: string, notes: string) => {
    try {
      await api.patch(`/verification/requests/${requestId}/request-info`, { notes });
      toast.success('Additional information requested');
      fetchRequests();
    } catch (error) {
      toast.error('Failed to request information');
    }
  };

  const viewRequestDetails = (request: VerificationRequest) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadForm({ ...uploadForm, documents: [...uploadForm.documents, ...files] });
  };

  const handleSubmitVerification = async () => {
    try {
      const formData = new FormData();
      formData.append('vendorType', uploadForm.vendorType);
      uploadForm.documents.forEach((file) => {
        formData.append('documents', file);
      });

      await api.post('/verification/submit', formData);
      toast.success('Verification request submitted');
      setShowUploadModal(false);
      setUploadForm({ vendorType: 'agent', documents: [] });
      fetchRequests();
    } catch (error) {
      toast.error('Failed to submit verification');
    }
  };

  const getVendorIcon = (type: string) => {
    const icons: Record<string, any> = {
      agent: User,
      agency: Building2,
      civil_engineer: HardHat,
      interior_designer: Palette,
    };
    return icons[type] || User;
  };

  const getStatusVariant = (status: string) => {
    const variants: Record<string, string> = {
      pending: 'default',
      under_review: 'info',
      approved: 'success',
      rejected: 'error',
      requires_info: 'warning',
    };
    return variants[status] || 'default';
  };

  const getDocumentIcon = (type: string) => {
    const icons: Record<string, any> = {
      cnic: FileText,
      license: Award,
      degree: FileText,
      experience: FileText,
      portfolio: FileText,
      tax_return: FileText,
      bank_statement: FileText,
    };
    return icons[type] || FileText;
  };

  const columns = [
    {
      key: 'vendorName' as const,
      title: 'Vendor',
      render: (value: string, row: VerificationRequest) => (
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-100">
            {getVendorIcon(row.vendorType)({ className: 'h-5 w-5 text-slate-600' })}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{value}</p>
            <p className="text-sm text-slate-500">{row.vendorType.replace('_', ' ')}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'documents' as const,
      title: 'Documents',
      render: (value: Document[]) => (
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-slate-400" />
          <span className="text-slate-700">{value.length} documents</span>
        </div>
      ),
    },
    {
      key: 'status' as const,
      title: 'Status',
      render: (value: string) => (
        <Badge 
          text={value.replace('_', ' ').charAt(0).toUpperCase() + value.replace('_', ' ').slice(1)}
          variant={getStatusVariant(value) as any}
        />
      ),
    },
    {
      key: 'submittedAt' as const,
      title: 'Submitted',
      render: (value: Date) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span className="text-slate-700">{new Date(value).toLocaleDateString()}</span>
        </div>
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
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Vendor Verification</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Verify and authenticate vendors to ensure platform trust and safety
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Requests</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.totalRequests}</p>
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
                  <p className="text-2xl font-bold text-slate-900">{stats?.pendingRequests}</p>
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
                  <p className="text-sm text-slate-500">Approved</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.approvedRequests}</p>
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
                  <p className="text-sm text-slate-500">Rejected</p>
                  <p className="text-2xl font-bold text-slate-900">{stats?.rejectedRequests}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Monthly Trend</p>
                  <p className="text-2xl font-bold text-slate-900">+{stats?.monthlyTrend}%</p>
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
                    placeholder="Search vendors..."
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
                    { value: 'under_review', label: 'Under Review' },
                    { value: 'approved', label: 'Approved' },
                    { value: 'rejected', label: 'Rejected' },
                    { value: 'requires_info', label: 'Requires Info' },
                  ]}
                />
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  options={[
                    { value: 'all', label: 'All Types' },
                    { value: 'agent', label: 'Agents' },
                    { value: 'agency', label: 'Agencies' },
                    { value: 'civil_engineer', label: 'Civil Engineers' },
                    { value: 'interior_designer', label: 'Interior Designers' },
                  ]}
                />
                <Button onClick={() => setShowUploadModal(true)} variant="accent">
                  <Upload className="h-4 w-4 mr-2" /> Submit Verification
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Requests Table */}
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
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Vendor</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Documents</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr 
                    key={request._id}
                    onClick={() => viewRequestDetails(request)}
                    className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-100">
                          {getVendorIcon(request.vendorType)({ className: 'h-5 w-5 text-slate-600' })}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{request.vendorName}</p>
                          <p className="text-sm text-slate-500">{request.vendorType.replace('_', ' ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-slate-400" />
                        <span className="text-slate-700">{request.documents.length} documents</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <Badge 
                        text={request.status.replace('_', ' ').charAt(0).toUpperCase() + request.status.replace('_', ' ').slice(1)}
                        variant={getStatusVariant(request.status) as any}
                      />
                    </td>
                    <td className="py-3 px-4 text-sm text-slate-600">
                      {new Date(request.submittedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedRequest(null); }}
        title="Verification Details"
        size="xl"
      >
        {selectedRequest && (
          <div className="space-y-6">
            {/* Vendor Info */}
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                {getVendorIcon(selectedRequest.vendorType)({ className: 'h-8 w-8' })}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900">{selectedRequest.vendorName}</h3>
                <p className="text-slate-600">{selectedRequest.vendorType.replace('_', ' ')}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Submitted: {new Date(selectedRequest.submittedAt).toLocaleDateString()}
                  </div>
                  {selectedRequest.reviewedAt && (
                    <div className="flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Reviewed: {new Date(selectedRequest.reviewedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
              <Badge 
                text={selectedRequest.status.replace('_', ' ').charAt(0).toUpperCase() + selectedRequest.status.replace('_', ' ').slice(1)}
                variant={getStatusVariant(selectedRequest.status) as any}
              />
            </div>

            {/* Documents */}
            <div>
              <h3 className="font-bold text-slate-900 mb-3">Documents</h3>
              <div className="space-y-3">
                {selectedRequest.documents.map((doc) => {
                  const DocIcon = getDocumentIcon(doc.type);
                  return (
                    <div key={doc._id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <DocIcon className="h-5 w-5 text-slate-400" />
                        <div>
                          <p className="font-medium text-slate-900">{doc.name}</p>
                          <p className="text-sm text-slate-500">{doc.type.replace('_', ' ')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          text={doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                          variant={getStatusVariant(doc.status) as any}
                        />
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            {selectedRequest.status === 'pending' || selectedRequest.status === 'under_review' ? (
              <div className="flex gap-3">
                <Button
                  onClick={() => handleApprove(selectedRequest._id)}
                  variant="accent"
                  className="flex-1"
                >
                  <CheckCircle className="h-4 w-4 mr-2" /> Approve
                </Button>
                <Button
                  onClick={() => handleRequestInfo(selectedRequest._id, 'Please provide additional information')}
                  variant="outline"
                  className="flex-1"
                >
                  <Send className="h-4 w-4 mr-2" /> Request Info
                </Button>
                <Button
                  onClick={() => handleReject(selectedRequest._id, 'Does not meet requirements')}
                  variant="outline"
                  className="flex-1 border-red-500 text-red-500"
                >
                  <XCircle className="h-4 w-4 mr-2" /> Reject
                </Button>
              </div>
            ) : selectedRequest.status === 'rejected' && selectedRequest.rejectionReason && (
              <div className="p-4 bg-red-50 rounded-lg">
                <p className="font-semibold text-red-900 mb-1">Rejection Reason</p>
                <p className="text-red-800">{selectedRequest.rejectionReason}</p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Upload Modal */}
      <Modal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title="Submit Verification"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Vendor Type</label>
            <Select
              value={uploadForm.vendorType}
              onChange={(e) => setUploadForm({ ...uploadForm, vendorType: e.target.value as any })}
              options={[
                { value: 'agent', label: 'Agent' },
                { value: 'agency', label: 'Agency' },
                { value: 'civil_engineer', label: 'Civil Engineer' },
                { value: 'interior_designer', label: 'Interior Designer' },
              ]}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Documents</label>
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center">
              <Upload className="h-12 w-12 mx-auto text-slate-400 mb-4" />
              <p className="text-slate-600 mb-2">Drag and drop files here</p>
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button variant="outline" size="sm" asChild>
                  <span>Browse Files</span>
                </Button>
              </label>
            </div>
            {uploadForm.documents.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadForm.documents.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-400" />
                      <span className="text-sm text-slate-700">{file.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const newDocs = uploadForm.documents.filter((_, i) => i !== index);
                        setUploadForm({ ...uploadForm, documents: newDocs });
                      }}
                    >
                      <XCircle className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <Button onClick={handleSubmitVerification} variant="accent" className="flex-1">
              <Send className="h-4 w-4 mr-2" /> Submit Verification
            </Button>
            <Button onClick={() => setShowUploadModal(false)} variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}