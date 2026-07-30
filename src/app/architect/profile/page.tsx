'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Camera, Briefcase, Award, Link as LinkIcon, Plus, X } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';

const specializationsOptions = [
  'Modern Architecture', 'Traditional Designs', 'Commercial Plazas', 
  'Luxury Villas', 'Minimalist Design', 'Landscape Architecture'
];

export default function ProfilePage() {
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: user?.name || 'Architect Name',
    email: user?.email || 'architect@example.com',
    phone: '+92 300 1234567',
    experience: '8',
    bio: 'Award-winning architect with 8+ years of experience in designing modern residential and commercial properties in Pakistan. Passionate about sustainable and energy-efficient designs.',
    portfolio: 'https://behance.net/architect_portfolio',
  });

  const [specs, setSpecs] = useState<string[]>(['Modern Architecture', 'Luxury Villas']);
  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleSpec = (spec: string) => {
    if (specs.includes(spec)) {
      setSpecs(specs.filter(s => s !== spec));
    } else {
      setSpecs([...specs, spec]);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Profile updated successfully!');
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground mt-1">Update your professional information and portfolio.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Avatar Upload */}
        <div className="w-full md:w-1/3 flex flex-col items-center">
          <div className="relative group">
            <div className="h-40 w-40 rounded-full border-4 border-background bg-secondary/10 overflow-hidden flex items-center justify-center shadow-lg">
              <span className="text-5xl font-bold text-secondary">{formData.name.charAt(0)}</span>
            </div>
            <label className="absolute bottom-2 right-2 h-10 w-10 bg-secondary text-white rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-secondary/90 transition-colors">
              <Camera className="h-5 w-5" />
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>
          <h2 className="mt-4 text-xl font-bold text-center">{formData.name}</h2>
          <p className="text-sm text-secondary font-medium">Verified Architect</p>
          
          <Card className="w-full mt-6 bg-muted/20">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{formData.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{formData.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Award className="h-4 w-4 text-muted-foreground" />
                <span>{formData.experience} Years Exp.</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form Fields */}
        <div className="w-full md:w-2/3 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <CardTitle className="mb-4">Personal Information</CardTitle>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input name="name" value={formData.name} onChange={handleInputChange} className="pl-9" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input name="email" type="email" value={formData.email} onChange={handleInputChange} className="pl-9" disabled />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input name="phone" value={formData.phone} onChange={handleInputChange} className="pl-9" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Years of Experience</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input name="experience" type="number" value={formData.experience} onChange={handleInputChange} className="pl-9" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Professional Bio</label>
                <textarea 
                  name="bio"
                  rows={4}
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-lg border border-border bg-background focus:ring-2 focus:ring-secondary outline-none transition-shadow resize-none"
                  placeholder="Tell clients about your expertise..."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <CardTitle className="mb-4">Specializations & Portfolio</CardTitle>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Areas of Expertise</label>
                <div className="flex flex-wrap gap-2">
                  {specializationsOptions.map(spec => (
                    <button
                      key={spec}
                      onClick={() => toggleSpec(spec)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1 transition-colors ${
                        specs.includes(spec) 
                          ? 'bg-secondary text-white border-secondary' 
                          : 'bg-background text-muted-foreground border-border hover:border-secondary/50'
                      }`}
                    >
                      {spec}
                      {specs.includes(spec) ? <X className="h-3 w-3 ml-1" /> : <Plus className="h-3 w-3 ml-1" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <label className="text-sm font-medium mb-1 block">Portfolio Link</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input name="portfolio" value={formData.portfolio} onChange={handleInputChange} className="pl-9" placeholder="https://..." />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Link to your Behance, Dribbble, or personal website.</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button variant="outline">Cancel</Button>
            <Button onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Profile Changes'}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
