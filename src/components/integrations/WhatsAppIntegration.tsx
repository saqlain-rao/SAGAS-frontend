'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, Phone, Copy, CheckCircle, 
  Share2, ExternalLink, Info, QrCode 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';

interface WhatsAppContact {
  name: string;
  phone: string;
  avatar?: string;
  role?: string;
  property?: string;
}

interface WhatsAppIntegrationProps {
  contact: WhatsAppContact;
  message?: string;
  showQrCode?: boolean;
}

export function WhatsAppIntegration({ 
  contact, 
  message = "Hello, I'm interested in your property listing on BuildNest Pakistan.",
  showQrCode = false 
}: WhatsAppIntegrationProps) {
  const [showModal, setShowModal] = useState(false);
  const [customMessage, setCustomMessage] = useState(message);
  const [copied, setCopied] = useState(false);

  const formatWhatsAppNumber = (phone: string) => {
    // Convert to international format without spaces or dashes
    return phone.replace(/[\s\-\(\)]/g, '').replace('+92', '92');
  };

  const generateWhatsAppLink = () => {
    const formattedNumber = formatWhatsAppNumber(contact.phone);
    const encodedMessage = encodeURIComponent(customMessage);
    return `https://wa.me/${formattedNumber}?text=${encodedMessage}`;
  };

  const openWhatsApp = () => {
    const link = generateWhatsAppLink();
    window.open(link, '_blank');
    toast.success('Opening WhatsApp...');
  };

  const copyLink = () => {
    const link = generateWhatsAppLink();
    navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success('WhatsApp link copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const copyNumber = () => {
    navigator.clipboard.writeText(contact.phone);
    toast.success('Phone number copied to clipboard!');
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          onClick={openWhatsApp}
          variant="outline"
          className="bg-green-500 text-white border-green-500 hover:bg-green-600"
          size="sm"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          WhatsApp
        </Button>
        {showQrCode && (
          <Button
            onClick={() => setShowModal(true)}
            variant="outline"
            size="sm"
          >
            <QrCode className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Connect via WhatsApp"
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
            </div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                <MessageCircle className="h-6 w-6" />
              </div>
            </div>
          </div>

          {/* Custom Message */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Custom Message</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-green-500 focus:outline-none transition-colors"
              rows={4}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Enter your message..."
            />
            <p className="text-xs text-slate-500 mt-1">This message will be pre-filled in WhatsApp</p>
          </div>

          {/* Phone Number */}
          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-600">WhatsApp Number</p>
                  <p className="font-bold text-green-900">{contact.phone}</p>
                </div>
              </div>
              <Button onClick={copyNumber} variant="outline" size="sm">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={openWhatsApp}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Open WhatsApp
            </Button>
            <Button
              onClick={copyLink}
              variant="outline"
              className="flex-1"
            >
              <Copy className="h-4 w-4 mr-2" />
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
          </div>

          {/* Info */}
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 mb-1">WhatsApp Integration</p>
                <p className="text-sm text-amber-800">
                  Clicking "Open WhatsApp" will redirect you to the WhatsApp app or web version with your message pre-filled. Make sure you have WhatsApp installed on your device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}

// Standalone WhatsApp page for marketing
export default function WhatsAppPage() {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('Hello, I\'m interested in your property listing on BuildNest Pakistan.');
  const [showModal, setShowModal] = useState(false);

  const handleOpenWhatsApp = () => {
    if (!phone) {
      toast.error('Please enter a phone number');
      return;
    }
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-white/10 text-white border border-white/20">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">WhatsApp Integration</h1>
            </div>
            <p className="text-green-100 text-lg max-w-2xl mx-auto">
              Connect with agents and vendors instantly via WhatsApp
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Connect */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-green-500" />
                Quick Connect
              </CardTitle>
              <CardDescription>
                Enter phone number to connect via WhatsApp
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
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-green-500 focus:outline-none transition-colors"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message..."
                />
              </div>
              <Button
                onClick={handleOpenWhatsApp}
                className="w-full bg-green-500 hover:bg-green-600 text-white"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Connect via WhatsApp
              </Button>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                WhatsApp Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Instant Messaging</h3>
                    <p className="text-sm text-slate-600">Connect with agents instantly through WhatsApp</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                    <Share2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Share Listings</h3>
                    <p className="text-sm text-slate-600">Share property listings directly on WhatsApp</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                    <ExternalLink className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Cross-Platform</h3>
                    <p className="text-sm text-slate-600">Works on mobile, desktop, and web versions of WhatsApp</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">QR Code Support</h3>
                    <p className="text-sm text-slate-600">Generate QR codes for quick WhatsApp connections</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Integration Examples */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-green-500" />
                Integration Examples
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h3 className="font-semibold text-slate-900 mb-2">Property Cards</h3>
                  <p className="text-sm text-slate-600 mb-4">Add WhatsApp button to property cards for instant agent contact</p>
                  <WhatsAppIntegration
                    contact={{
                      name: 'Ahmed Khan',
                      phone: '+92 300 1234567',
                      role: 'Real Estate Agent',
                      property: '5 Marla House in DHA Phase 6',
                    }}
                  />
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h3 className="font-semibold text-slate-900 mb-2">Agent Profiles</h3>
                  <p className="text-sm text-slate-600 mb-4">Enable WhatsApp contact from agent profile pages</p>
                  <WhatsAppIntegration
                    contact={{
                      name: 'Sarah Ahmed',
                      phone: '+92 321 7654321',
                      role: 'Property Consultant',
                    }}
                    showQrCode
                  />
                </div>
                <div className="p-4 bg-slate-50 rounded-xl">
                  <h3 className="font-semibold text-slate-900 mb-2">Marketplace</h3>
                  <p className="text-sm text-slate-600 mb-4">Connect with service providers via WhatsApp</p>
                  <WhatsAppIntegration
                    contact={{
                      name: 'Dr. Ali Hassan',
                      phone: '+92 333 9876543',
                      role: 'Civil Engineer',
                    }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Connect via WhatsApp"
        size="lg"
      >
        <div className="space-y-6">
          <div className="p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm text-green-600">WhatsApp Number</p>
                  <p className="font-bold text-green-900">{phone}</p>
                </div>
              </div>
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(phone);
                  toast.success('Phone number copied!');
                }}
                variant="outline"
                size="sm"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
            <p className="p-4 bg-slate-50 rounded-xl text-slate-700">{message}</p>
          </div>

          <Button
            onClick={() => {
              const formattedNumber = phone.replace(/[\s\-\(\)]/g, '').replace('+92', '92');
              const encodedMessage = encodeURIComponent(message);
              window.open(`https://wa.me/${formattedNumber}?text=${encodedMessage}`, '_blank');
              toast.success('Opening WhatsApp...');
              setShowModal(false);
            }}
            className="w-full bg-green-500 hover:bg-green-600 text-white"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Open WhatsApp
          </Button>
        </div>
      </Modal>
    </div>
  );
}