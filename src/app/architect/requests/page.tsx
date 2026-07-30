'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Ruler, Home, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

// Mock data
const mockRequests = [
  {
    id: 'req-1',
    client: 'Ahmed Raza',
    plotSize: '1 Kanal',
    location: 'DHA Phase 6, Lahore',
    unit: 'Double Story',
    rooms: 5,
    budget: 'PKR 150,000',
    status: 'pending',
    date: '2 hours ago',
    description: 'Looking for a modern minimalist design with an open kitchen and a small pool in the backyard.'
  },
  {
    id: 'req-2',
    client: 'Fatima Ali',
    plotSize: '10 Marla',
    location: 'Bahria Town, Islamabad',
    unit: 'Single Story',
    rooms: 3,
    budget: 'PKR 80,000',
    status: 'pending',
    date: '5 hours ago',
    description: 'Need a traditional design layout with spacious bedrooms and a small front lawn.'
  },
  {
    id: 'req-3',
    client: 'Usman Tariq',
    plotSize: '2 Kanal',
    location: 'Clifton, Karachi',
    unit: 'Double Story + Basement',
    rooms: 8,
    budget: 'PKR 350,000',
    status: 'in_progress',
    date: '1 day ago',
    description: 'Luxury villa design with home theater in basement, servant quarters, and large terraces.'
  },
  {
    id: 'req-4',
    client: 'Zainab Khan',
    plotSize: '5 Marla',
    location: 'Wapda Town, Lahore',
    unit: 'Double Story',
    rooms: 4,
    budget: 'PKR 60,000',
    status: 'completed',
    date: '1 week ago',
    description: 'Maximize space utility, modern elevation.'
  },
  {
    id: 'req-5',
    client: 'Ali Hassan',
    plotSize: '1 Kanal',
    location: 'F-11, Islamabad',
    unit: 'Double Story',
    rooms: 6,
    budget: 'PKR 180,000',
    status: 'rejected',
    date: '2 weeks ago',
    description: 'Spanish architecture style required.'
  },
];

export default function RequestsPage() {
  const [requests, setRequests] = useState(mockRequests);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedReq, setSelectedReq] = useState<any>(null);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'in_progress': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'completed': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'rejected': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const getStatusLabel = (status: string) => {
    return status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    setSelectedReq(null);
  };

  const filteredRequests = requests.filter(r => {
    const matchesSearch = r.client.toLowerCase().includes(search.toLowerCase()) || r.location.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || r.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">House Map Requests</h1>
          <p className="text-muted-foreground mt-1">Manage and respond to client design requests.</p>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search by client name or location..." 
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {['all', 'pending', 'in_progress', 'completed', 'rejected'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    filter === status 
                      ? 'bg-secondary text-white' 
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {status === 'all' ? 'All Requests' : getStatusLabel(status)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <div key={req.id} className="border border-border rounded-xl p-5 hover:border-secondary/50 transition-colors bg-background/50">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">{req.client}</h3>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(req.status)}`}>
                          {getStatusLabel(req.status)}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> {req.date}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 text-secondary" /> {req.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Ruler className="h-4 w-4 text-secondary" /> {req.plotSize}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Home className="h-4 w-4 text-secondary" /> {req.unit} ({req.rooms} Rooms)
                        </div>
                      </div>
                      
                      <p className="mt-4 text-sm line-clamp-2 text-foreground/80">{req.description}</p>
                    </div>
                    
                    <div className="flex md:flex-col gap-2 shrink-0">
                      <Button variant="outline" onClick={() => setSelectedReq(req)}>View Details</Button>
                      {req.status === 'pending' && (
                        <>
                          <Button className="bg-secondary text-white hover:bg-secondary/90" onClick={() => handleStatusChange(req.id, 'in_progress')}>
                            Accept
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No requests found matching your filters.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal for Request Details */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card w-full max-w-2xl rounded-2xl border border-border shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h2 className="text-xl font-bold">Request Details</h2>
              <button onClick={() => setSelectedReq(null)} className="p-2 hover:bg-muted rounded-full">
                <XCircle className="h-6 w-6 text-muted-foreground" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Client Name</p>
                  <p className="text-lg font-semibold">{selectedReq.client}</p>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(selectedReq.status)}`}>
                  {getStatusLabel(selectedReq.status)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 bg-muted/30 p-4 rounded-xl">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Location</p>
                  <p className="font-medium text-sm">{selectedReq.location}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Plot Size</p>
                  <p className="font-medium text-sm">{selectedReq.plotSize}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Property Type</p>
                  <p className="font-medium text-sm">{selectedReq.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Rooms Needed</p>
                  <p className="font-medium text-sm">{selectedReq.rooms}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Proposed Budget</p>
                  <p className="font-medium text-sm text-accent">{selectedReq.budget}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Request Date</p>
                  <p className="font-medium text-sm">{selectedReq.date}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-semibold mb-2">Description & Requirements</p>
                <div className="bg-muted/30 p-4 rounded-xl text-sm leading-relaxed">
                  {selectedReq.description}
                </div>
              </div>
            </div>
            
            {selectedReq.status === 'pending' && (
              <div className="p-6 border-t border-border bg-muted/10 flex justify-end gap-3">
                <Button variant="outline" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleStatusChange(selectedReq.id, 'rejected')}>
                  Reject Request
                </Button>
                <Button onClick={() => handleStatusChange(selectedReq.id, 'in_progress')}>
                  Accept & Start Project
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
