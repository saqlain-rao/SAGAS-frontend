'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Images, Video, Play, Pause, Maximize2, X, ChevronLeft, 
  ChevronRight, Share2, Download, Info, CheckCircle, 
  Layers, LayoutGrid, Eye, Heart, Bookmark, Volume2, VolumeX, Plus 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import toast from 'react-hot-toast';

interface MediaItem {
  _id: string;
  type: 'image' | 'video' | 'virtual_tour';
  url: string;
  thumbnail?: string;
  title: string;
  description?: string;
  duration?: number;
  isCover?: boolean;
}

interface PropertyGalleryProps {
  propertyId: string;
  media: MediaItem[];
  showVirtualTour?: boolean;
  allowUpload?: boolean;
}

export function PropertyGallery({ 
  propertyId, 
  media, 
  showVirtualTour = true,
  allowUpload = false 
}: PropertyGalleryProps) {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [uploading, setUploading] = useState(false);

  const currentMedia = media[currentMediaIndex];

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const selectMedia = (index: number) => {
    setCurrentMediaIndex(index);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (currentMedia.type === 'video') {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const openGalleryModal = (mediaItem: MediaItem) => {
    setSelectedMedia(mediaItem);
    setShowGalleryModal(true);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: currentMedia.title,
          url: currentMedia.url,
        });
      } catch (error) {
        toast.error('Failed to share');
      }
    } else {
      navigator.clipboard.writeText(currentMedia.url);
      toast.success('Link copied to clipboard!');
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentMedia.url;
    link.download = currentMedia.title;
    link.click();
    toast.success('Download started');
  };

  const uploadMedia = async (files: File[]) => {
    setUploading(true);
    // Simulate upload
    setTimeout(() => {
      setUploading(false);
      toast.success('Media uploaded successfully!');
    }, 2000);
  };

  const getMediaTypeIcon = (type: string) => {
    if (type === 'video') return Video;
    if (type === 'virtual_tour') return Layers;
    return Images;
  };

  return (
    <div className="space-y-4">
      {/* Main Gallery */}
      <Card>
        <CardContent className="p-0">
          <div className="relative aspect-video bg-slate-900">
            {currentMedia.type === 'image' && (
              <img
                src={currentMedia.url}
                alt={currentMedia.title}
                className="w-full h-full object-cover"
              />
            )}
            {currentMedia.type === 'video' && (
              <div className="relative w-full h-full">
                <video
                  src={currentMedia.url}
                  className="w-full h-full object-cover"
                  autoPlay={false}
                  controls={false}
                  muted={isMuted}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
                {!isPlaying && (
                  <button
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-colors"
                  >
                    <Play className="h-16 w-16 text-white" />
                  </button>
                )}
              </div>
            )}
            {currentMedia.type === 'virtual_tour' && (
              <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                <div className="text-center text-white">
                  <Layers className="h-16 w-16 mx-auto mb-4 text-amber-400" />
                  <p className="text-xl font-bold">Virtual Tour</p>
                  <p className="text-slate-400">360° Interactive Experience</p>
                  <Button variant="accent" className="mt-4">
                    <Play className="h-4 w-4 mr-2" /> Start Tour
                  </Button>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    onClick={prevMedia}
                    variant="outline"
                    size="sm"
                    className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <div className="flex items-center gap-1">
                    {media.map((item, index) => (
                      <button
                        key={item._id}
                        onClick={() => selectMedia(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentMediaIndex ? 'bg-amber-500' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                  <Button
                    onClick={nextMedia}
                    variant="outline"
                    size="sm"
                    className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  {currentMedia.type === 'video' && (
                    <>
                      <Button
                        onClick={togglePlay}
                        variant="outline"
                        size="sm"
                        className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Button
                        onClick={toggleMute}
                        variant="outline"
                        size="sm"
                        className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                      >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </Button>
                    </>
                  )}
                  <Button
                    onClick={toggleFullscreen}
                    variant="outline"
                    size="sm"
                    className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={() => openGalleryModal(currentMedia)}
                    variant="outline"
                    size="sm"
                    className="bg-white/20 text-white hover:bg-white/30 border-white/20"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Media Type Badge */}
            <div className="absolute top-4 left-4">
              <Badge
                text={currentMedia.type.replace('_', ' ').toUpperCase()}
                variant="accent"
                size="sm"
                className="bg-amber-500 text-white"
              />
            </div>

            {/* Media Count */}
            <div className="absolute top-4 right-4">
              <Badge
                text={`${currentMediaIndex + 1} / ${media.length}`}
                variant="default"
                size="sm"
                className="bg-black/50 text-white"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
        {media.map((item, index) => (
          <button
            key={item._id}
            onClick={() => selectMedia(index)}
            className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
              index === currentMediaIndex
                ? 'border-amber-500 ring-2 ring-amber-200'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {item.type === 'image' && (
              <img
                src={item.thumbnail || item.url}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            )}
            {item.type === 'video' && (
              <div className="relative w-full h-full bg-slate-200">
                <img
                  src={item.thumbnail || item.url}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="h-8 w-8 text-white" />
                </div>
              </div>
            )}
            {item.type === 'virtual_tour' && (
              <div className="w-full h-full bg-slate-200 flex items-center justify-center">
                <Layers className="h-8 w-8 text-slate-400" />
              </div>
            )}
            {item.isCover && (
              <div className="absolute top-1 left-1">
                <Badge text="Cover" variant="accent" size="sm" />
              </div>
            )}
            {item.type === 'video' && (
              <div className="absolute bottom-1 right-1">
                <Badge text={item.duration ? `${Math.floor(item.duration / 60)}:${(item.duration % 60).toString().padStart(2, '0')}` : 'Video'} variant="default" size="sm" />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Media Type Tabs */}
      <div className="flex gap-2">
        <Button
          onClick={() => setCurrentMediaIndex(0)}
          variant={currentMedia.type === 'image' ? 'accent' : 'outline'}
          size="sm"
          className={currentMedia.type === 'image' ? 'bg-amber-500' : ''}
        >
          <Images className="h-4 w-4 mr-2" />
          Images ({media.filter(m => m.type === 'image').length})
        </Button>
        {media.some(m => m.type === 'video') && (
          <Button
            onClick={() => setCurrentMediaIndex(media.findIndex(m => m.type === 'video'))}
            variant={currentMedia.type === 'video' ? 'accent' : 'outline'}
            size="sm"
            className={currentMedia.type === 'video' ? 'bg-amber-500' : ''}
          >
            <Video className="h-4 w-4 mr-2" />
            Videos ({media.filter(m => m.type === 'video').length})
          </Button>
        )}
        {showVirtualTour && media.some(m => m.type === 'virtual_tour') && (
          <Button
            onClick={() => setCurrentMediaIndex(media.findIndex(m => m.type === 'virtual_tour'))}
            variant={currentMedia.type === 'virtual_tour' ? 'accent' : 'outline'}
            size="sm"
            className={currentMedia.type === 'virtual_tour' ? 'bg-amber-500' : ''}
          >
            <Layers className="h-4 w-4 mr-2" />
            Virtual Tour
          </Button>
        )}
        {allowUpload && (
          <Button
            onClick={() => document.getElementById('media-upload')?.click()}
            variant="outline"
            size="sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Upload
          </Button>
        )}
        <input
          type="file"
          id="media-upload"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={(e) => uploadMedia(Array.from(e.target.files || []))}
        />
      </div>

      {/* Fullscreen Modal */}
      <Modal
        isOpen={isFullscreen}
        onClose={() => setIsFullscreen(false)}
        title="Fullscreen View"
        size="xl"
        showCloseButton={false}
      >
        <div className="relative aspect-video bg-slate-900">
          {currentMedia.type === 'image' && (
            <img
              src={currentMedia.url}
              alt={currentMedia.title}
              className="w-full h-full object-contain"
            />
          )}
          {currentMedia.type === 'video' && (
            <video
              src={currentMedia.url}
              className="w-full h-full object-contain"
              controls
              autoPlay
            />
          )}
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </Modal>

      {/* Media Detail Modal */}
      <Modal
        isOpen={showGalleryModal}
        onClose={() => { setShowGalleryModal(false); setSelectedMedia(null); }}
        title="Media Details"
        size="lg"
      >
        {selectedMedia && (
          <div className="space-y-4">
            <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden">
              {selectedMedia.type === 'image' && (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full h-full object-contain"
                />
              )}
              {selectedMedia.type === 'video' && (
                <video
                  src={selectedMedia.url}
                  className="w-full h-full object-contain"
                  controls
                />
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{selectedMedia.title}</h3>
              {selectedMedia.description && (
                <p className="text-slate-600 mt-2">{selectedMedia.description}</p>
              )}
            </div>
            <div className="flex gap-3">
              <Button onClick={handleShare} variant="outline" className="flex-1">
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
              <Button onClick={handleDownload} variant="outline" className="flex-1">
                <Download className="h-4 w-4 mr-2" /> Download
              </Button>
              <Button variant="outline" className="flex-1">
                <Heart className="h-4 w-4 mr-2" /> Save
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// Standalone gallery page
export default function PropertyGalleryPage() {
  const [propertyId, setPropertyId] = useState('');
  const [galleryMedia, setGalleryMedia] = useState<MediaItem[]>([]);

  const mockMedia: MediaItem[] = [
    {
      _id: 'media1',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200',
      title: 'Front View',
      description: 'Beautiful front view of the property with modern architecture',
      isCover: true,
    },
    {
      _id: 'media2',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200',
      title: 'Living Room',
      description: 'Spacious living room with natural lighting',
    },
    {
      _id: 'media3',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1200',
      title: 'Kitchen',
      description: 'Modern kitchen with premium appliances',
    },
    {
      _id: 'media4',
      type: 'video',
      url: 'https://sample-videos.com/video123/property-tour.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
      title: 'Property Tour',
      description: 'Complete video tour of the property',
      duration: 180,
    },
    {
      _id: 'media5',
      type: 'virtual_tour',
      url: 'https://sample-vt.com/property360',
      thumbnail: 'https://images.unsplash.com/photo-1574362828495-9e67e3b5a6c7?w=400',
      title: '360° Virtual Tour',
      description: 'Interactive virtual tour experience',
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
                <Images className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Property Gallery</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              View properties with images, videos, and interactive virtual tours
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <PropertyGallery
          propertyId="demo"
          media={galleryMedia.length > 0 ? galleryMedia : mockMedia}
          showVirtualTour={true}
          allowUpload={true}
        />
      </div>
    </div>
  );
}