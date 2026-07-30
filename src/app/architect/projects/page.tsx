'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle, Clock, MapPin, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const mockProjects = [
  {
    id: 'proj-1',
    client: 'Usman Tariq',
    plotSize: '2 Kanal',
    location: 'Clifton, Karachi',
    status: 'designing',
    timeline: '2 weeks remaining',
    price: 'PKR 350,000',
    plan2D: null,
    plan3D: null
  },
  {
    id: 'proj-2',
    client: 'Kashif Mehmood',
    plotSize: '10 Marla',
    location: 'DHA Phase 5, Lahore',
    status: 'client_review',
    timeline: 'Pending approval',
    price: 'PKR 120,000',
    plan2D: 'ground_floor_plan.pdf',
    plan3D: 'front_elevation_3d.jpg'
  },
  {
    id: 'proj-3',
    client: 'Zainab Khan',
    plotSize: '5 Marla',
    location: 'Wapda Town, Lahore',
    status: 'completed',
    timeline: 'Completed on Oct 12',
    price: 'PKR 60,000',
    plan2D: 'complete_plan.pdf',
    plan3D: 'full_3d_render.mp4'
  }
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(mockProjects);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'designing': return <span className="bg-blue-500/10 text-blue-600 px-3 py-1 rounded-full text-xs font-medium border border-blue-500/20">Designing</span>;
      case 'client_review': return <span className="bg-yellow-500/10 text-yellow-600 px-3 py-1 rounded-full text-xs font-medium border border-yellow-500/20">Client Review</span>;
      case 'completed': return <span className="bg-green-500/10 text-green-600 px-3 py-1 rounded-full text-xs font-medium border border-green-500/20">Completed</span>;
      default: return null;
    }
  };

  const handleFileUpload = (id: string, type: 'plan2D' | 'plan3D') => {
    // Mock file upload
    setProjects(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, [type]: type === 'plan2D' ? 'new_2d_plan.pdf' : 'new_3d_design.jpg' };
      }
      return p;
    }));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Active Projects</h1>
          <p className="text-muted-foreground mt-1">Manage ongoing designs and deliver to clients.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="hover:border-secondary transition-colors overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 border-b border-border">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{project.client}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-4 w-4" /> {project.location} ({project.plotSize})
                    </p>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-4 mt-6">
                  <div className="flex items-center gap-2">
                    {getStatusBadge(project.status)}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium text-accent">
                    <Clock className="h-4 w-4" /> {project.timeline}
                  </div>
                  <div className="flex items-center gap-1 text-sm font-medium ml-auto">
                    {project.price}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-muted/20">
                <h4 className="text-sm font-semibold mb-4">Deliverables</h4>
                
                <div className="space-y-3">
                  {/* 2D Plan Upload */}
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">2D Floor Plan</p>
                        {project.plan2D ? (
                          <p className="text-xs text-green-600 flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" /> Uploaded: {project.plan2D}
                          </p>
                        ) : (
                          <p className="text-xs text-muted-foreground">Not uploaded yet</p>
                        )}
                      </div>
                    </div>
                    {project.status !== 'completed' && (
                      <label className="cursor-pointer">
                        <Button variant="outline" size="sm" asChild>
                          <span>
                            <Upload className="h-4 w-4 mr-2" /> 
                            {project.plan2D ? 'Update' : 'Upload'}
                          </span>
                        </Button>
                        <input type="file" className="hidden" onChange={() => handleFileUpload(project.id, 'plan2D')} />
                      </label>
                    )}
                  </div>

                  {/* 3D Plan Upload */}
                  <div className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                        <Upload className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">3D Elevation Design</p>
                        {project.plan3D ? (
                          <p className="text-xs text-green-600 flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" /> Uploaded: {project.plan3D}
                          </p>
                        ) : (
                          <p className="text-xs text-muted-foreground">Not uploaded yet</p>
                        )}
                      </div>
                    </div>
                    {project.status !== 'completed' && (
                      <label className="cursor-pointer">
                        <Button variant="outline" size="sm" asChild>
                          <span>
                            <Upload className="h-4 w-4 mr-2" />
                            {project.plan3D ? 'Update' : 'Upload'}
                          </span>
                        </Button>
                        <input type="file" className="hidden" onChange={() => handleFileUpload(project.id, 'plan3D')} />
                      </label>
                    )}
                  </div>
                </div>

                {project.status !== 'completed' && (
                  <div className="mt-6 flex justify-end gap-3">
                    <Button variant="outline">Request Client Review</Button>
                    <Button className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                      Mark Completed
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
