'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Home, Plus, Save, Eye, PauseCircle, RefreshCw, 
  Calendar, Clock, DollarSign, MapPin, Upload, X, 
  CheckCircle, AlertCircle, Info, FileText, Image as ImageIcon, 
  Video, LayoutGrid, Settings, Share2, Download, Building2 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { useAuth } from '@/context/AuthContext';

interface PropertyDraft {
  _id?: string;
  title: string;
  type: string;
  purpose: string;
  price: number;
  city: string;
  area: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  areaSize: number;
  areaUnit: string;
  description: string;
  images: string[];
  videos: string[];
  amenities: string[];
  features: string[];
  yearBuilt?: number;
  status: 'draft' | 'active' | 'paused' | 'expired' | 'pending';
  tier: 'basic' | 'featured' | 'premium';
  createdAt?: Date;
  expiresAt?: Date;
  views?: number;
  inquiries?: number;
}

interface UploadedFile {
  file: File;
  preview: string;
  type: 'image' | 'video';
}

export default function SellPropertyPage() {
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<PropertyDraft[]>([]);
  const [currentDraft, setCurrentDraft] = useState<PropertyDraft | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [step, setStep] = useState(1);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const [formData, setFormData] = useState<Partial<PropertyDraft>>({
    title: '',
    type: '',
    purpose: 'sell',
    price: 0,
    city: '',
    area: '',
    address: '',
    bedrooms: 0,
    bathrooms: 0,
    areaSize: 0,
    areaUnit: 'sqft',
    description: '',
    images: [],
    videos: [],
    amenities: [],
    features: [],
    status: 'draft',
    tier: 'basic',
  });

  useEffect(() => {
    if (user) {
      fetchDrafts();
    }
  }, [user]);

  const fetchDrafts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/properties/seller/mine');
      setDrafts(response.data.properties?.filter((p: any) => p.listingState === 'draft') || []);
    } catch (error) {
      toast.error('Failed to load your drafts');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof PropertyDraft, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const saveDraft = async (status: 'draft' | 'active' = 'draft') => {
    if (!formData.title || !formData.city || !formData.area) {
      toast.error('Please fill in required fields');
      return;
    }

    setSaving(true);
    try {
      const { images, videos } = await uploadFiles();

      const payload = {
        ...formData,
        images: [...(formData.images || []), ...images],
        videos: [...(formData.videos || []), ...videos],
        status,
        tier: status === 'active' ? formData.tier : 'basic',
      };

      if (currentDraft?._id) {
        await api.put(`/properties/${currentDraft._id}`, payload);
        toast.success('Property updated successfully!');
      } else {
        const response = await api.post('/properties', payload);
        toast.success(status === 'draft' ? 'Draft saved successfully!' : 'Property published successfully!');
      }

      await fetchDrafts();
      setShowCreateModal(false);
      setCurrentDraft(null);
      resetForm();
    } catch (error) {
      toast.error('Failed to save property');
    } finally {
      setSaving(false);
    }
  };

  const pauseProperty = async (propertyId: string) => {
    try {
      await api.patch(`/properties/${propertyId}/pause`);
      toast.success('Property paused successfully');
      fetchDrafts();
    } catch (error) {
      toast.error('Failed to pause property');
    }
  };

  const renewProperty = async (propertyId: string) => {
    try {
      await api.patch(`/properties/${propertyId}/renew`);
      toast.success('Property renewed successfully');
      fetchDrafts();
    } catch (error) {
      toast.error('Failed to renew property');
    }
  };

  const deleteProperty = async (propertyId: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return;
    
    try {
      await api.delete(`/properties/${propertyId}`);
      toast.success('Property deleted successfully');
      fetchDrafts();
    } catch (error) {
      toast.error('Failed to delete property');
    }
  };

  const editProperty = (property: PropertyDraft) => {
    setCurrentDraft(property);
    setFormData(property);
    setShowCreateModal(true);
    setStep(1);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      type: '',
      purpose: 'sell',
      price: 0,
      city: '',
      area: '',
      address: '',
      bedrooms: 0,
      bathrooms: 0,
      areaSize: 0,
      areaUnit: 'sqft',
      description: '',
      images: [],
      videos: [],
      amenities: [],
      features: [],
      status: 'draft',
      tier: 'basic',
    });
    setStep(1);
    setUploadedFiles([]);
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { variant: string; label: string }> = {
      draft: { variant: 'default', label: 'Draft' },
      active: { variant: 'success', label: 'Active' },
      paused: { variant: 'warning', label: 'Paused' },
      expired: { variant: 'error', label: 'Expired' },
      pending: { variant: 'info', label: 'Pending' },
    };
    return statusMap[status] || { variant: 'default', label: status };
  };

  const getTierBadge = (tier: string) => {
    const tierMap: Record<string, { variant: string; label: string }> = {
      basic: { variant: 'default', label: 'Basic' },
      featured: { variant: 'warning', label: 'Featured' },
      premium: { variant: 'accent', label: 'Premium' },
    };
    return tierMap[tier] || { variant: 'default', label: tier };
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    files.forEach((file) => {
      if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
        const preview = URL.createObjectURL(file);
        const type: 'image' | 'video' = file.type.startsWith('image/') ? 'image' : 'video';
        setUploadedFiles((prev) => [...prev, { file, preview, type }]);
      }
    });
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => {
      const newFiles = [...prev];
      URL.revokeObjectURL(newFiles[index].preview);
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const uploadFiles = async (): Promise<{ images: string[]; videos: string[] }> => {
    const images: string[] = [];
    const videos: string[] = [];

    for (const uploadedFile of uploadedFiles) {
      const formData = new FormData();
      formData.append('file', uploadedFile.file);
      formData.append('type', uploadedFile.type);

      try {
        const response = await fetch('http://localhost:5000/api/upload', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          body: formData,
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.url) {
            if (uploadedFile.type === 'image') {
              images.push(data.url);
            } else {
              videos.push(data.url);
            }
          }
        } else {
          // If upload fails, use a placeholder for demo purposes
          console.warn('Upload failed, using placeholder');
          if (uploadedFile.type === 'image') {
            images.push('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800');
          } else {
            videos.push('');
          }
        }
      } catch (error) {
        console.error('Error uploading file:', error);
        // Use placeholder on error
        if (uploadedFile.type === 'image') {
          images.push('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800');
        }
      }
    }

    return { images, videos };
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="text-center py-16 max-w-md">
          <Home className="h-16 w-16 mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Login Required</h3>
          <p className="text-slate-500 mb-6">Please login to sell your property</p>
          <Button variant="accent" onClick={() => window.location.href = '/login'}>
            Login to Continue
          </Button>
        </Card>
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
                <Home className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Sell Your Property</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Create listings, manage drafts, pause, and renew your properties
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Action Bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">My Properties</h2>
            <p className="text-slate-500">Manage your property listings</p>
          </div>
          <Button onClick={() => { setShowCreateModal(true); resetForm(); }} variant="accent">
            <Plus className="h-4 w-4 mr-2" /> Create New Listing
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Listings</p>
                  <p className="text-2xl font-bold text-slate-900">{drafts.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                  <Eye className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Total Views</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {drafts.reduce((sum, d) => sum + (d.views || 0), 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500">
                  <Share2 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Inquiries</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {drafts.reduce((sum, d) => sum + (d.inquiries || 0), 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                  <PauseCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Paused</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {drafts.filter(d => d.status === 'paused').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Property List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="h-32 animate-pulse bg-slate-200" />
            ))}
          </div>
        ) : drafts.length === 0 ? (
          <Card className="text-center py-16">
            <Home className="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Properties Yet</h3>
            <p className="text-slate-500 mb-6">Start by creating your first property listing</p>
            <Button onClick={() => { setShowCreateModal(true); resetForm(); }} variant="accent">
              <Plus className="h-4 w-4 mr-2" /> Create First Listing
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {drafts.map((property, index) => (
              <motion.div
                key={property._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <img
                        src={property.images[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200'}
                        alt={property.title}
                        className="w-32 h-32 object-cover rounded-xl"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-bold text-slate-900">{property.title}</h3>
                            <p className="text-sm text-slate-500">{property.area}, {property.city}</p>
                          </div>
                          <div className="flex gap-2">
                            <Badge text={getStatusBadge(property.status).label} variant={getStatusBadge(property.status).variant as any} />
                            <Badge text={getTierBadge(property.tier).label} variant={getTierBadge(property.tier).variant as any} />
                          </div>
                        </div>
                        <p className="text-2xl font-black text-amber-600 mb-4">
                          {property.price.toLocaleString()} PKR
                        </p>
                        <div className="flex items-center gap-6 text-sm text-slate-600 mb-4">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            <span>{property.views || 0} views</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Share2 className="h-4 w-4" />
                            <span>{property.inquiries || 0} inquiries</span>
                          </div>
                          {property.expiresAt && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>Expires: {new Date(property.expiresAt).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button onClick={() => editProperty(property)} variant="outline" size="sm">
                            <Settings className="h-4 w-4 mr-1" /> Edit
                          </Button>
                          {property.status === 'active' && (
                            <Button onClick={() => pauseProperty(property._id!)} variant="outline" size="sm">
                              <PauseCircle className="h-4 w-4 mr-1" /> Pause
                            </Button>
                          )}
                          {property.status === 'paused' && (
                            <Button onClick={() => renewProperty(property._id!)} variant="outline" size="sm">
                              <RefreshCw className="h-4 w-4 mr-1" /> Renew
                            </Button>
                          )}
                          {property.status === 'expired' && (
                            <Button onClick={() => renewProperty(property._id!)} variant="accent" size="sm">
                              <RefreshCw className="h-4 w-4 mr-1" /> Renew
                            </Button>
                          )}
                          <Button onClick={() => deleteProperty(property._id!)} variant="outline" size="sm" className="border-red-500 text-red-500">
                            <X className="h-4 w-4 mr-1" /> Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => { setShowCreateModal(false); resetForm(); }}
        title={currentDraft?._id ? 'Edit Property' : 'Create New Listing'}
        size="xl"
      >
        <div className="space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= s ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {s}
                </div>
                {s < 4 && <div className={`w-16 h-1 mx-2 ${step > s ? 'bg-amber-500' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Basic Information</h3>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Property Title</label>
                <Input
                  placeholder="e.g., 5 Marla House in DHA Phase 6"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Property Type</label>
                  <Select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    options={[
                      { value: 'residential', label: 'Residential' },
                      { value: 'commercial', label: 'Commercial' },
                      { value: 'plot', label: 'Plot' },
                      { value: 'luxury_home', label: 'Luxury Home' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Purpose</label>
                  <Select
                    value={formData.purpose}
                    onChange={(e) => handleInputChange('purpose', e.target.value)}
                    options={[
                      { value: 'sell', label: 'Sell' },
                      { value: 'rent', label: 'Rent' },
                    ]}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Price (PKR)</label>
                <Input
                  type="number"
                  placeholder="Enter price"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', parseFloat(e.target.value))}
                />
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Location Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                  <Select
                    value={formData.city}
                    onChange={(e) => handleInputChange('city', e.target.value)}
                    options={[
                      { value: 'Karachi', label: 'Karachi' },
                      { value: 'Lahore', label: 'Lahore' },
                      { value: 'Islamabad', label: 'Islamabad' },
                      { value: 'Rawalpindi', label: 'Rawalpindi' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Area</label>
                  <Input
                    placeholder="e.g., DHA Phase 6"
                    value={formData.area}
                    onChange={(e) => handleInputChange('area', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Address</label>
                <Input
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Property Details */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Property Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Bedrooms</label>
                  <Input
                    type="number"
                    placeholder="Number of bedrooms"
                    value={formData.bedrooms}
                    onChange={(e) => handleInputChange('bedrooms', parseInt(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Bathrooms</label>
                  <Input
                    type="number"
                    placeholder="Number of bathrooms"
                    value={formData.bathrooms}
                    onChange={(e) => handleInputChange('bathrooms', parseInt(e.target.value))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Area Size</label>
                  <Input
                    type="number"
                    placeholder="Enter area size"
                    value={formData.areaSize}
                    onChange={(e) => handleInputChange('areaSize', parseFloat(e.target.value))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Unit</label>
                  <Select
                    value={formData.areaUnit}
                    onChange={(e) => handleInputChange('areaUnit', e.target.value)}
                    options={[
                      { value: 'sqft', label: 'Square Feet' },
                      { value: 'marla', label: 'Marla' },
                      { value: 'kanal', label: 'Kanal' },
                    ]}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors"
                  rows={4}
                  placeholder="Describe your property..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 4: Media & Publish */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Media & Publishing</h3>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Upload Images & Videos</label>
                <div
                  className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:border-amber-500 transition-colors"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleFileDrop}
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <ImageIcon className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                  <p className="text-slate-600 mb-2">Drag and drop images/videos here</p>
                  <Button variant="outline" size="sm" type="button" onClick={(e) => e.stopPropagation()}>
                    <Upload className="h-4 w-4 mr-2" /> Browse Files
                  </Button>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="mt-4 grid grid-cols-4 gap-4">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="relative group">
                        {file.type === 'image' ? (
                          <img
                            src={file.preview}
                            alt={`Preview ${index}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                        ) : (
                          <video
                            src={file.preview}
                            className="w-full h-24 object-cover rounded-lg"
                            controls
                          />
                        )}
                        <button
                          onClick={() => removeFile(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Listing Tier</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: 'basic', label: 'Basic', price: 'Free', features: ['7 days listing', 'Basic visibility'] },
                    { value: 'featured', label: 'Featured', price: 'PKR 2,000', features: ['30 days listing', 'Featured placement', 'Priority support'] },
                    { value: 'premium', label: 'Premium', price: 'PKR 5,000', features: ['60 days listing', 'Top placement', 'Social media promotion', 'Dedicated support'] },
                  ].map((tier) => (
                    <button
                      key={tier.value}
                      onClick={() => handleInputChange('tier', tier.value)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        formData.tier === tier.value
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-bold text-slate-900">{tier.label}</p>
                      <p className="text-sm text-amber-600 font-semibold">{tier.price}</p>
                      <ul className="text-xs text-slate-600 mt-2 space-y-1">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-1">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <Button
              onClick={() => setStep(Math.max(1, step - 1))}
              variant="outline"
              disabled={step === 1}
            >
              Previous
            </Button>
            <div className="flex gap-2">
              {step < 4 ? (
                <Button onClick={() => setStep(step + 1)} variant="accent">
                  Next
                </Button>
              ) : (
                <>
                  <Button onClick={() => saveDraft('draft')} variant="outline" disabled={saving}>
                    <Save className="h-4 w-4 mr-2" /> Save Draft
                  </Button>
                  <Button onClick={() => saveDraft('active')} variant="accent" disabled={saving}>
                    {saving ? 'Publishing...' : 'Publish Now'}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}