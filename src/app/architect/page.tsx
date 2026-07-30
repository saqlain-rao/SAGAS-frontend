'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ClipboardList, FolderKanban, CheckCircle2, DollarSign, ArrowRight, User } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

// Realistic mock data
const mockStats = {
  totalRequests: 24,
  activeProjects: 8,
  completedProjects: 45,
  totalEarnings: 'PKR 1,250,000'
};

const recentRequests = [
  { id: '1', client: 'Ahmed Raza', location: 'DHA Phase 6, Lahore', size: '1 Kanal', date: '2 hours ago', status: 'pending' },
  { id: '2', client: 'Fatima Ali', location: 'Bahria Town, Islamabad', size: '10 Marla', date: '5 hours ago', status: 'pending' },
  { id: '3', client: 'Usman Tariq', location: 'Clifton, Karachi', size: '2 Kanal', date: '1 day ago', status: 'in_progress' },
];

export default function ArchitectDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card hover:border-secondary transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Requests</p>
                <p className="text-3xl font-bold mt-2">{mockStats.totalRequests}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                <ClipboardList className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card hover:border-secondary transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Active Projects</p>
                <p className="text-3xl font-bold mt-2">{mockStats.activeProjects}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                <FolderKanban className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card hover:border-secondary transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold mt-2">{mockStats.completedProjects}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card hover:border-accent transition-colors">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Earnings</p>
                <p className="text-xl font-bold mt-2">{mockStats.totalEarnings}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Requests */}
        <Card className="lg:col-span-2">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <CardTitle>Recent Requests</CardTitle>
              <Link href="/architect/requests" className="text-sm text-secondary hover:underline flex items-center gap-1">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentRequests.map((req) => (
                <div key={req.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border bg-background hover:border-secondary/50 transition-colors">
                  <div>
                    <h3 className="font-semibold">{req.client}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{req.size} • {req.location}</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    <span className="text-xs text-muted-foreground">{req.date}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      req.status === 'pending' ? 'bg-yellow-500/10 text-yellow-600' : 'bg-secondary/10 text-secondary'
                    }`}>
                      {req.status === 'pending' ? 'Pending' : 'In Progress'}
                    </span>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardContent className="pt-6">
            <CardTitle className="mb-6">Quick Actions</CardTitle>
            <div className="space-y-3">
              <Link href="/architect/requests" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-secondary hover:bg-secondary/5 transition-all group">
                <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ClipboardList className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Review Requests</p>
                  <p className="text-xs text-muted-foreground">3 new pending requests</p>
                </div>
              </Link>
              <Link href="/architect/projects" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-secondary hover:bg-secondary/5 transition-all group">
                <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FolderKanban className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="font-medium text-sm">Update Projects</p>
                  <p className="text-xs text-muted-foreground">Upload plans & updates</p>
                </div>
              </Link>
              <Link href="/architect/profile" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-secondary hover:bg-secondary/5 transition-all group">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <User className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-sm">Edit Profile</p>
                  <p className="text-xs text-muted-foreground">Update your portfolio</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
