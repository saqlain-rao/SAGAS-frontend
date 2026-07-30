'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, Copy, CheckCircle, AlertCircle, Info, Clock, 
  PhoneCall, PhoneOutgoing, Video, Mail, Calendar 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';

interface PhoneContact {
  name: string;
  phone: string;
  avatar?: string;
  role?: string;
  property?: string;
  workingHours?: {
    start: string;
    end: string;
    timezone: string;
  };
  availability?: 'available' | 'busy' | 'unavailable';
}

interface DirectCallProps {
  contact: PhoneContact;
  showVideoCall?: boolean;
  showScheduleCall?: boolean;
}

export function DirectCall({ 
  contact, 
  showVideoCall = false,
  showScheduleCall = false 
}: DirectCallProps) {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const makeCall = () => {
    window.location.href = `tel:${contact.phone}`;
    toast.success('Initiating call...');
  };

  const copyNumber = () => {
    navigator.clipboard.writeText(contact.phone);
    setCopied(true);
    toast.success('Phone number copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const getAvailabilityColor = (availability?: string) => {
    const colors = {
      available: 'bg-green-100 text-green-700',
      busy: 'bg-amber-100 text-amber-700',
      unavailable: 'bg-red-100 text-red-700',
    };
    return colors[availability as keyof typeof colors] || colors.available;
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          onClick={makeCall}
          variant="outline"
          className="border-blue-500 text-blue-500 hover:bg-blue-50"
          size="sm"
        >
          <Phone className="h-4 w-4 mr-2" />
          Call
        </Button>
        {showVideoCall && (
          <Button variant="outline" size="sm">
            <Video className="h-4 w-4" />
          </Button>
        )}
        {showScheduleCall && (
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Contact Details"
        size="lg"
      >
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            {contact.avatar && (
              <img
                src={contact.avatar}
                alt={contact.name}
                className="w-16 h-16 rounded-full object-cover"
              />
            )}
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-900">{contact.name}</h3>
              {contact.role && (
                <p className="text-slate-600">{contact.role}</p>
              )}
              {contact.property && (
                <p className="text-sm text-slate-500 mt-1">{contact.property}</p>
              )}
              {contact.availability && (
                <Badge 
                  text={contact.availability.charAt(0).toUpperCase() + contact.availability.slice(1)} 
                  variant="success"
                  size="sm"
                  className="mt-2"
                />
              )}
            </div>
          </div>

          {/* Phone */}
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600">Phone Number</p>
                  <p className="font-bold text-blue-900">{contact.phone}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={makeCall} variant="accent" size="sm">
                  <PhoneOutgoing className="h-4 w-4 mr-1" /> Call
                </Button>
                <Button onClick={copyNumber} variant="outline" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          {contact.workingHours && (
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-slate-500" />
                <div>
                  <p className="text-sm text-slate-500">Working Hours</p>
                  <p className="font-semibold text-slate-900">
                    {contact.workingHours.start} - {contact.workingHours.end} ({contact.workingHours.timezone})
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={makeCall}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
            >
              <PhoneCall className="h-4 w-4 mr-2" />
              Make Call
            </Button>
            {showVideoCall && (
              <Button variant="outline" className="flex-1">
                <Video className="h-4 w-4 mr-2" />
                Video Call
              </Button>
            )}
            {showScheduleCall && (
              <Button variant="outline" className="flex-1">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Call
              </Button>
            )}
          </div>

          {/* Info */}
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 mb-1">Call Charges</p>
                <p className="text-sm text-amber-800">
                  Standard call charges may apply based on your mobile plan. International rates may apply for overseas numbers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

// Standalone page for calling system
export default function DirectCallPage() {
  const [phone, setPhone] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [contact, setContact] = useState<PhoneContact | null>(null);

  const handleMakeCall = () => {
    if (!phone) {
      toast.error('Please enter a phone number');
      return;
    }
    setContact({
      name: 'Contact',
      phone: phone,
    });
    setShowModal(true);
  };

  const recentContacts: PhoneContact[] = [
    {
      name: 'Ahmed Khan',
      phone: '+92 300 1234567',
      role: 'Real Estate Agent',
      property: '5 Marla House in DHA Phase 6',
      workingHours: {
        start: '9:00 AM',
        end: '6:00 PM',
        timezone: 'PKT',
      },
      availability: 'available',
    },
    {
      name: 'Sarah Ahmed',
      phone: '+92 321 7654321',
      role: 'Property Consultant',
      workingHours: {
        start: '10:00 AM',
        end: '7:00 PM',
        timezone: 'PKT',
      },
      availability: 'busy',
    },
    {
      name: 'Dr. Ali Hassan',
      phone: '+92 333 9876543',
      role: 'Civil Engineer',
      workingHours: {
        start: '8:00 AM',
        end: '5:00 PM',
        timezone: 'PKT',
      },
      availability: 'available',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-white/10 text-white border border-white/20">
                <Phone className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Direct Call Integration</h1>
            </div>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              Connect directly with agents and vendors via phone calls
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Call */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-blue-500" />
                Quick Call
              </CardTitle>
              <CardDescription>
                Enter phone number to make a direct call
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                <Input
                  placeholder="+92 300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <Button
                onClick={handleMakeCall}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              >
                <PhoneCall className="h-4 w-4 mr-2" />
                Make Call
              </Button>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-blue-500" />
                Call Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Direct Calls</h3>
                    <p className="text-sm text-slate-600">Make direct phone calls to agents and vendors</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <Video className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Video Calls</h3>
                    <p className="text-sm text-slate-600">Schedule video calls for property viewings</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Schedule Calls</h3>
                    <p className="text-sm text-slate-600">Schedule calls at convenient times</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Working Hours</h3>
                    <p className="text-sm text-slate-600">View availability and working hours</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Contacts */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-blue-500" />
                Recent Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recentContacts.map((contact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-slate-900">{contact.name}</h3>
                        <Badge 
                          text={contact.availability ? contact.availability.charAt(0).toUpperCase() + contact.availability.slice(1) : 'Unknown'} 
                          variant={getAvailabilityColor(contact.availability) as any}
                          size="sm"
                        />
                      </div>
                      {contact.role && (
                        <p className="text-sm text-slate-600 mb-1">{contact.role}</p>
                      )}
                      {contact.property && (
                        <p className="text-sm text-slate-500 mb-3">{contact.property}</p>
                      )}
                      {contact.workingHours && (
                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                          <Clock className="h-4 w-4" />
                          <span>{contact.workingHours.start} - {contact.workingHours.end}</span>
                        </div>
                      )}
                      <DirectCall
                        contact={contact}
                        showVideoCall={true}
                        showScheduleCall={true}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Contact Details"
        size="lg"
      >
        {contact && (
          <div className="space-y-6">
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-blue-600">Phone Number</p>
                    <p className="font-bold text-blue-900">{contact.phone}</p>
                  </div>
                </div>
                <Button
                  onClick={() => {
                    window.location.href = `tel:${contact.phone}`;
                    toast.success('Initiating call...');
                  }}
                  variant="accent"
                  size="sm"
                >
                  <PhoneOutgoing className="h-4 w-4 mr-1" /> Call
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => {
                  window.location.href = `tel:${contact.phone}`;
                  setShowModal(false);
                }}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
              >
                <PhoneCall className="h-4 w-4 mr-2" />
                Make Call
              </Button>
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(contact.phone);
                  toast.success('Phone number copied!');
                }}
                variant="outline"
                className="flex-1"
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy Number
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function getAvailabilityColor(availability?: string) {
  const colors = {
    available: 'bg-green-100 text-green-700',
    busy: 'bg-amber-100 text-amber-700',
    unavailable: 'bg-red-100 text-red-700',
  };
  return colors[availability as keyof typeof colors] || colors.available;
}