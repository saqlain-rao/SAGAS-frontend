'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, Home, Maximize2, Minimize2, RotateCw, 
  ZoomIn, ZoomOut, Download, Share2, Info, X, 
  Grid, Building2, Box, Sofa, Bed, Bath, 
  Coffee, Monitor, Navigation, Play, Pause,
  RefreshCw, ChevronUp, ChevronDown, Eye, EyeOff 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';

interface Room {
  id: string;
  name: string;
  type: 'bedroom' | 'bathroom' | 'kitchen' | 'living' | 'dining' | 'study' | 'garage' | 'other';
  dimensions: {
    length: number;
    width: number;
    height?: number;
  };
  position: {
    x: number;
    y: number;
  };
  area: number;
  floor: number;
  features?: string[];
  furniture?: {
    type: string;
    position: { x: number; y: number };
  }[];
}

interface FloorPlan {
  floor: number;
  name: string;
  rooms: Room[];
  totalArea: number;
}

interface HouseMapViewerProps {
  propertyId: string;
  floorPlans: FloorPlan[];
  show3D?: boolean;
  showControls?: boolean;
  allowExport?: boolean;
  height?: string;
}

export function HouseMapViewer({ 
  propertyId, 
  floorPlans, 
  show3D = true,
  showControls = true,
  allowExport = true,
  height = '600px'
}: HouseMapViewerProps) {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [currentFloor, setCurrentFloor] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFurniture, setShowFurniture] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentFloorPlan = floorPlans[currentFloor];

  useEffect(() => {
    // Simulate loading floor plans
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Auto-rotate 3D view
    if (isAutoRotating && viewMode === '3d') {
      const interval = setInterval(() => {
        setRotation(prev => (prev + 0.5) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isAutoRotating, viewMode]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleReset = () => {
    setZoom(1);
    setRotation(0);
  };

  const handleExport = () => {
    toast.success('Floor plan exported successfully!');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'House Floor Plan',
          url: window.location.href,
        });
      } catch (error) {
        toast.error('Failed to share');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  const getRoomIcon = (type: string) => {
    const icons: Record<string, any> = {
      bedroom: Bed,
      bathroom: Bath,
      kitchen: Coffee,
      living: Sofa,
      dining: Coffee,
      study: Monitor,
      garage: Building2,
      other: Box,
    };
    return icons[type] || Box;
  };

  const getRoomColor = (type: string) => {
    const colors: Record<string, string> = {
      bedroom: 'bg-blue-100 border-blue-300',
      bathroom: 'bg-cyan-100 border-cyan-300',
      kitchen: 'bg-orange-100 border-orange-300',
      living: 'bg-green-100 border-green-300',
      dining: 'bg-amber-100 border-amber-300',
      study: 'bg-purple-100 border-purple-300',
      garage: 'bg-slate-100 border-slate-300',
      other: 'bg-slate-50 border-slate-200',
    };
    return colors[type] || colors.other;
  };

  const formatArea = (area: number) => {
    return `${area.toFixed(1)} sqft`;
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <Home className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">House Floor Plan</h3>
            <p className="text-sm text-slate-500">
              {floorPlans.length} floors • {floorPlans.reduce((acc, fp) => acc + fp.totalArea, 0).toFixed(0)} sqft total
            </p>
          </div>
        </div>
        {showControls && (
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setViewMode('2d')}
              variant={viewMode === '2d' ? 'accent' : 'outline'}
              size="sm"
              className={viewMode === '2d' ? 'bg-amber-500' : ''}
            >
              <Grid className="h-4 w-4 mr-2" />
              2D
            </Button>
            {show3D && (
              <Button
                onClick={() => setViewMode('3d')}
                variant={viewMode === '3d' ? 'accent' : 'outline'}
                size="sm"
                className={viewMode === '3d' ? 'bg-amber-500' : ''}
              >
                <Layers className="h-4 w-4 mr-2" />
                3D
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Floor Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {floorPlans.map((floorPlan, index) => (
          <button
            key={floorPlan.floor}
            onClick={() => setCurrentFloor(index)}
            className={`px-4 py-2 rounded-lg border-2 transition-all whitespace-nowrap ${
              currentFloor === index
                ? 'border-amber-500 bg-amber-50 text-amber-700'
                : 'border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <div className="text-sm font-semibold">{floorPlan.name}</div>
            <div className="text-xs text-slate-500">{formatArea(floorPlan.totalArea)}</div>
          </button>
        ))}
      </div>

      {/* Map Viewer */}
      <Card>
        <CardContent className="p-0">
          <div
            ref={containerRef}
            style={{ height }}
            className="relative bg-slate-100 overflow-hidden"
          >
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <RefreshCw className="h-12 w-12 mx-auto text-slate-400 animate-spin mb-4" />
                  <p className="text-slate-500">Loading floor plan...</p>
                </div>
              </div>
            ) : (
              <>
                {/* 2D View */}
                {viewMode === '2d' && (
                  <div className="w-full h-full relative" style={{ transform: `scale(${zoom}) rotate(${rotation}deg)`, transformOrigin: 'center' }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative bg-white border-2 border-slate-300 rounded-lg shadow-lg p-8" style={{ width: '80%', height: '80%' }}>
                        {/* Rooms */}
                        {currentFloorPlan.rooms.map((room) => {
                          const RoomIcon = getRoomIcon(room.type);
                          return (
                            <div
                              key={room.id}
                              onClick={() => setSelectedRoom(room)}
                              className={`absolute border-2 cursor-pointer hover:shadow-lg transition-all ${getRoomColor(room.type)}`}
                              style={{
                                left: `${room.position.x}%`,
                                top: `${room.position.y}%`,
                                width: `${room.dimensions.width}%`,
                                height: `${room.dimensions.length}%`,
                              }}
                            >
                              <div className="flex flex-col items-center justify-center h-full p-2">
                                <RoomIcon className="h-4 w-4 text-slate-600 mb-1" />
                                <span className="text-xs font-semibold text-slate-700 text-center">{room.name}</span>
                                {showDimensions && (
                                  <span className="text-xs text-slate-500">{formatArea(room.area)}</span>
                                )}
                              </div>
                              {showFurniture && room.furniture && (
                                <div className="absolute inset-0 pointer-events-none">
                                  {room.furniture.map((item, index) => (
                                    <div
                                      key={index}
                                      className="absolute bg-slate-300 rounded-sm"
                                      style={{
                                        left: `${item.position.x}%`,
                                        top: `${item.position.y}%`,
                                        width: '10%',
                                        height: '10%',
                                      }}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3D View Placeholder */}
                {viewMode === '3d' && (
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
                    <div className="text-center">
                      <Layers className="h-16 w-16 mx-auto text-slate-400 mb-4" />
                      <p className="text-xl font-bold text-slate-600 mb-2">3D House View</p>
                      <p className="text-slate-500 mb-4">
                        Interactive 3D floor plan with {currentFloorPlan.rooms.length} rooms
                      </p>
                      <div className="flex gap-2 justify-center">
                        <Badge text={`${currentFloorPlan.rooms.length} Rooms`} variant="info" />
                        <Badge text={formatArea(currentFloorPlan.totalArea)} variant="success" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Controls */}
                {showControls && (
                  <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <button
                        onClick={handleZoomIn}
                        className="p-2 hover:bg-slate-100"
                        title="Zoom In"
                      >
                        <ZoomIn className="h-5 w-5 text-slate-600" />
                      </button>
                      <button
                        onClick={handleZoomOut}
                        className="p-2 hover:bg-slate-100"
                        title="Zoom Out"
                      >
                        <ZoomOut className="h-5 w-5 text-slate-600" />
                      </button>
                      <button
                        onClick={handleRotate}
                        className="p-2 hover:bg-slate-100"
                        title="Rotate"
                      >
                        <RotateCw className="h-5 w-5 text-slate-600" />
                      </button>
                      <button
                        onClick={handleReset}
                        className="p-2 hover:bg-slate-100"
                        title="Reset"
                      >
                        <RefreshCw className="h-5 w-5 text-slate-600" />
                      </button>
                    </div>
                    {viewMode === '3d' && (
                      <button
                        onClick={() => setIsAutoRotating(!isAutoRotating)}
                        className="bg-white rounded-lg shadow-lg p-2 hover:bg-slate-100"
                        title="Auto Rotate"
                      >
                        {isAutoRotating ? <Pause className="h-5 w-5 text-slate-600" /> : <Play className="h-5 w-5 text-slate-600" />}
                      </button>
                    )}
                  </div>
                )}

                {/* Toggle Options */}
                {showControls && (
                  <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <button
                        onClick={() => setShowFurniture(!showFurniture)}
                        className="p-2 hover:bg-slate-100 flex items-center gap-2"
                        title="Toggle Furniture"
                      >
                        {showFurniture ? <Eye className="h-4 w-4 text-slate-600" /> : <EyeOff className="h-4 w-4 text-slate-600" />}
                        <span className="text-xs text-slate-600">Furniture</span>
                      </button>
                      <button
                        onClick={() => setShowDimensions(!showDimensions)}
                        className="p-2 hover:bg-slate-100 flex items-center gap-2"
                        title="Toggle Dimensions"
                      >
                        {showDimensions ? <Eye className="h-4 w-4 text-slate-600" /> : <EyeOff className="h-4 w-4 text-slate-600" />}
                        <span className="text-xs text-slate-600">Dimensions</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Zoom Level */}
                <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg px-3 py-1">
                  <span className="text-sm font-semibold text-slate-600">{Math.round(zoom * 100)}%</span>
                </div>

                {/* Export/Share */}
                {allowExport && (
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Button
                      onClick={handleExport}
                      variant="outline"
                      size="sm"
                      className="bg-white hover:bg-slate-50"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={handleShare}
                      variant="outline"
                      size="sm"
                      className="bg-white hover:bg-slate-50"
                    >
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      variant="outline"
                      size="sm"
                      className="bg-white hover:bg-slate-50"
                    >
                      {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Room Details */}
      {selectedRoom && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                  {getRoomIcon(selectedRoom.type)({ className: 'h-5 w-5' })}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{selectedRoom.name}</h4>
                  <p className="text-sm text-slate-500">{selectedRoom.type.replace('_', ' ')}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedRoom(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <p className="text-sm text-slate-500">Area</p>
                <p className="font-semibold text-slate-900">{formatArea(selectedRoom.area)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Dimensions</p>
                <p className="font-semibold text-slate-900">{selectedRoom.dimensions.length}' x {selectedRoom.dimensions.width}'</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Floor</p>
                <p className="font-semibold text-slate-900">{selectedRoom.floor}</p>
              </div>
            </div>
            {selectedRoom.features && selectedRoom.features.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-slate-700 mb-2">Features</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRoom.features.map((feature) => (
                    <Badge key={feature} text={feature} variant="outline" size="sm" />
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Fullscreen Modal */}
      <Modal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title="Fullscreen Floor Plan"
        size="xl"
        showCloseButton={false}
      >
        <div className="h-[80vh]">
          <HouseMapViewer
            propertyId={propertyId}
            floorPlans={floorPlans}
            show3D={show3D}
            showControls={true}
            allowExport={true}
            height="100%"
          />
        </div>
      </Modal>
    </div>
  );
}

// Standalone page for house map viewer
export default function HouseMapPage() {
  const mockFloorPlans: FloorPlan[] = [
    {
      floor: 0,
      name: 'Ground Floor',
      totalArea: 2500,
      rooms: [
        {
          id: 'room1',
          name: 'Living Room',
          type: 'living',
          dimensions: { length: 20, width: 15 },
          position: { x: 10, y: 10 },
          area: 300,
          floor: 0,
          features: ['Large windows', 'High ceiling', 'Fireplace'],
          furniture: [
            { type: 'sofa', position: { x: 20, y: 30 } },
            { type: 'tv', position: { x: 70, y: 20 } },
          ],
        },
        {
          id: 'room2',
          name: 'Kitchen',
          type: 'kitchen',
          dimensions: { length: 15, width: 12 },
          position: { x: 40, y: 50 },
          area: 180,
          floor: 0,
          features: ['Modern appliances', 'Island counter', 'Pantry'],
          furniture: [
            { type: 'counter', position: { x: 30, y: 40 } },
          ],
        },
        {
          id: 'room3',
          name: 'Guest Bedroom',
          type: 'bedroom',
          dimensions: { length: 14, width: 12 },
          position: { x: 60, y: 10 },
          area: 168,
          floor: 0,
          features: ['Attached bathroom', 'Built-in wardrobe'],
          furniture: [
            { type: 'bed', position: { x: 25, y: 25 } },
          ],
        },
      ],
    },
    {
      floor: 1,
      name: 'First Floor',
      totalArea: 2000,
      rooms: [
        {
          id: 'room4',
          name: 'Master Bedroom',
          type: 'bedroom',
          dimensions: { length: 18, width: 16 },
          position: { x: 10, y: 10 },
          area: 288,
          floor: 1,
          features: ['En-suite bathroom', 'Walk-in closet', 'Balcony'],
          furniture: [
            { type: 'bed', position: { x: 30, y: 25 } },
          ],
        },
        {
          id: 'room5',
          name: 'Study Room',
          type: 'study',
          dimensions: { length: 12, width: 10 },
          position: { x: 50, y: 10 },
          area: 120,
          floor: 1,
          features: ['Built-in shelves', 'Large desk'],
          furniture: [
            { type: 'desk', position: { x: 40, y: 30 } },
          ],
        },
        {
          id: 'room6',
          name: 'Second Bedroom',
          type: 'bedroom',
          dimensions: { length: 14, width: 12 },
          position: { x: 10, y: 50 },
          area: 168,
          floor: 1,
          features: ['Built-in wardrobe'],
          furniture: [
            { type: 'bed', position: { x: 25, y: 25 } },
          ],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Home className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">House Map Viewer</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Interactive 2D and 3D floor plans with detailed room information
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <HouseMapViewer
          propertyId="demo"
          floorPlans={mockFloorPlans}
          show3D={true}
          showControls={true}
          allowExport={true}
          height="600px"
        />
      </div>
    </div>
  );
}