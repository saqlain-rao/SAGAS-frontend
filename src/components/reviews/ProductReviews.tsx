'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, ThumbsUp, ThumbsDown, MessageSquare, Filter, 
  Search, CheckCircle, AlertCircle, TrendingUp, Award,
  Clock, User, Send, Flag, Share2, Bookmark, Home 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Review {
  _id: string;
  user: {
    _id: string;
    name: string;
    avatar: string;
    verified: boolean;
  };
  rating: number;
  title: string;
  comment: string;
  pros: string[];
  cons: string[];
  images: string[];
  entity: {
    type: 'property' | 'agent' | 'agency' | 'service';
    id: string;
    name: string;
  };
  helpful: number;
  notHelpful: number;
  reported: boolean;
  verified: boolean;
  createdAt: Date;
  response?: {
    content: string;
    author: string;
    createdAt: Date;
  };
}

interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  verifiedReviews: number;
  recentReviews: number;
}

interface ProductReviewsProps {
  entityType: 'property' | 'agent' | 'agency' | 'service';
  entityId: string;
  entityName: string;
}

export function ProductReviews({ entityType, entityId, entityName }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'verified' | 'with_images' | 'recent'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest' | 'helpful'>('recent');
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const [newReview, setNewReview] = useState({
    rating: 5,
    title: '',
    comment: '',
    pros: '',
    cons: '',
  });

  useEffect(() => {
    fetchReviews();
  }, [entityType, entityId, filter, sortBy]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const [reviewsRes, statsRes] = await Promise.all([
        api.get(`/reviews`, {
          params: {
            entityType,
            entityId,
            filter,
            sortBy,
          }
        }),
        api.get(`/reviews/stats`, {
          params: {
            entityType,
            entityId,
          }
        }),
      ]);
      
      setReviews(reviewsRes.data.data || mockReviews);
      setStats(statsRes.data.data || mockStats);
    } catch (error) {
      toast.error('Failed to load reviews');
      setReviews(mockReviews);
      setStats(mockStats);
    } finally {
      setLoading(false);
    }
  };

  const mockReviews: Review[] = [
    {
      _id: '1',
      user: {
        _id: 'u1',
        name: 'Ahmed Hassan',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        verified: true,
      },
      rating: 5,
      title: 'Excellent property and amazing agent',
      comment: 'I recently purchased a property through this platform and the experience was fantastic. The property was exactly as described, and the agent was incredibly helpful throughout the entire process.',
      pros: ['Professional service', 'Transparent process', 'Great location', 'Well-maintained property'],
      cons: ['Minor paperwork delays'],
      images: [],
      entity: {
        type: entityType,
        id: entityId,
        name: entityName,
      },
      helpful: 24,
      notHelpful: 2,
      reported: false,
      verified: true,
      createdAt: new Date('2024-01-20'),
      response: {
        content: 'Thank you for your wonderful review! We\'re glad to hear you had a great experience.',
        author: 'Team',
        createdAt: new Date('2024-01-21'),
      },
    },
    {
      _id: '2',
      user: {
        _id: 'u2',
        name: 'Fatima Ali',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
        verified: true,
      },
      rating: 4,
      title: 'Good experience overall',
      comment: 'The property met most of our expectations. The agent was responsive and helpful. Would recommend to others looking for similar properties.',
      pros: ['Responsive agent', 'Good communication', 'Reasonable price'],
      cons: ['Property needed some maintenance'],
      images: [],
      entity: {
        type: entityType,
        id: entityId,
        name: entityName,
      },
      helpful: 18,
      notHelpful: 3,
      reported: false,
      verified: true,
      createdAt: new Date('2024-01-15'),
    },
    {
      _id: '3',
      user: {
        _id: 'u3',
        name: 'Muhammad Usman',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
        verified: false,
      },
      rating: 5,
      title: 'Highly recommended!',
      comment: 'Great service from start to finish. The team was professional and made the entire process smooth.',
      pros: ['Professional team', 'Smooth process', 'Great follow-up'],
      cons: [],
      images: [],
      entity: {
        type: entityType,
        id: entityId,
        name: entityName,
      },
      helpful: 15,
      notHelpful: 1,
      reported: false,
      verified: false,
      createdAt: new Date('2024-01-10'),
    },
  ];

  const mockStats: ReviewStats = {
    totalReviews: 124,
    averageRating: 4.5,
    ratingDistribution: {
      5: 78,
      4: 32,
      3: 10,
      2: 3,
      1: 1,
    },
    verifiedReviews: 98,
    recentReviews: 24,
  };

  const handleHelpful = async (reviewId: string, helpful: boolean) => {
    try {
      await api.post(`/reviews/${reviewId}/helpful`, { helpful });
      setReviews(reviews.map(review => 
        review._id === reviewId 
          ? { 
              ...review, 
              helpful: helpful ? review.helpful + 1 : review.helpful,
              notHelpful: !helpful ? review.notHelpful + 1 : review.notHelpful
            }
          : review
      ));
      toast.success('Review marked as helpful');
    } catch (error) {
      toast.error('Failed to mark review');
    }
  };

  const handleReport = async (reviewId: string) => {
    try {
      await api.post(`/reviews/${reviewId}/report`);
      setReviews(reviews.map(review => 
        review._id === reviewId ? { ...review, reported: true } : review
      ));
      toast.success('Review reported');
    } catch (error) {
      toast.error('Failed to report review');
    }
  };

  const handleSubmitReview = async () => {
    if (!newReview.title || !newReview.comment) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      await api.post('/reviews', {
        entityType,
        entityId,
        ...newReview,
        pros: newReview.pros.split(',').map(p => p.trim()).filter(p => p),
        cons: newReview.cons.split(',').map(c => c.trim()).filter(c => c),
      });
      
      toast.success('Review submitted successfully!');
      setShowWriteModal(false);
      setNewReview({ rating: 5, title: '', comment: '', pros: '', cons: '' });
      fetchReviews();
    } catch (error) {
      toast.error('Failed to submit review');
    }
  };

  const viewReviewDetails = (review: Review) => {
    setSelectedReview(review);
    setShowDetailModal(true);
  };

  const renderStars = (rating: number, size = 'md') => {
    const sizeClasses = {
      sm: 'h-3 w-3',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
    };
    
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${sizeClasses[size as keyof typeof sizeClasses]} ${
              i < rating ? 'text-amber-400 fill-current' : 'text-slate-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-slate-200 rounded-xl animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      {stats && (
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-4xl font-black text-amber-600">{stats.averageRating.toFixed(1)}</p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {renderStars(stats.averageRating, 'lg')}
                </div>
                <p className="text-sm text-slate-500 mt-1">{stats.totalReviews} reviews</p>
              </div>
              <div className="col-span-2">
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm text-slate-600 w-3">{rating}</span>
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${(stats.ratingDistribution[rating as keyof typeof stats.ratingDistribution] / stats.totalReviews) * 100}%` }}
                    />
                  </div>
                      <span className="text-sm text-slate-500 w-8">
                        {stats.ratingDistribution[rating as keyof typeof stats.ratingDistribution]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-slate-600">{stats.verifiedReviews} verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-sm text-slate-600">{stats.recentReviews} recent</span>
                </div>
                <Button
                  onClick={() => setShowWriteModal(true)}
                  variant="accent"
                  className="w-full"
                >
                  <Star className="h-4 w-4 mr-2" /> Write Review
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search reviews..."
            className="pl-10"
          />
        </div>
        <Select
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
          options={[
            { value: 'all', label: 'All Reviews' },
            { value: 'verified', label: 'Verified Only' },
            { value: 'with_images', label: 'With Images' },
            { value: 'recent', label: 'Recent' },
          ]}
        />
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          options={[
            { value: 'recent', label: 'Most Recent' },
            { value: 'highest', label: 'Highest Rated' },
            { value: 'lowest', label: 'Lowest Rated' },
            { value: 'helpful', label: 'Most Helpful' },
          ]}
        />
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={review.user.avatar}
                    alt={review.user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-slate-900">{review.user.name}</span>
                      {review.user.verified && (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      )}
                      {review.verified && (
                        <Badge text="Verified Purchase" variant="success" size="sm" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      {renderStars(review.rating)}
                      <span className="text-sm text-slate-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-semibold text-slate-900 mb-2">{review.title}</h4>
                    <p className="text-slate-600 line-clamp-3 mb-3">{review.comment}</p>
                    
                    {review.pros.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-semibold text-green-600 mb-1">Pros:</p>
                        <div className="flex flex-wrap gap-1">
                          {review.pros.slice(0, 3).map((pro) => (
                            <Badge key={pro} text={pro} variant="success" size="sm" />
                          ))}
                        </div>
                      </div>
                    )}

                    {review.response && (
                      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm font-semibold text-blue-900 mb-1">Response:</p>
                        <p className="text-sm text-blue-800">{review.response.content}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-4 mt-4">
                      <button
                        onClick={() => handleHelpful(review._id, true)}
                        className="flex items-center gap-1 text-sm text-slate-500 hover:text-green-600 transition-colors"
                      >
                        <ThumbsUp className="h-4 w-4" />
                        Helpful ({review.helpful})
                      </button>
                      <button
                        onClick={() => handleHelpful(review._id, false)}
                        className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-600 transition-colors"
                      >
                        <ThumbsDown className="h-4 w-4" />
                        ({review.notHelpful})
                      </button>
                      <button
                        onClick={() => viewReviewDetails(review)}
                        className="flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 transition-colors"
                      >
                        <MessageSquare className="h-4 w-4" />
                        View Details
                      </button>
                      <button
                        onClick={() => handleReport(review._id)}
                        className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-600 transition-colors"
                        disabled={review.reported}
                      >
                        <Flag className="h-4 w-4" />
                        {review.reported ? 'Reported' : 'Report'}
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Write Review Modal */}
      <Modal
        isOpen={showWriteModal}
        onClose={() => setShowWriteModal(false)}
        title="Write a Review"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Rating</label>
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-6 w-6 ${
                      i < newReview.rating
                        ? 'text-amber-400 fill-current'
                        : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
            <Input
              placeholder="Summarize your experience"
              value={newReview.title}
              onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Review</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none transition-colors"
              rows={4}
              placeholder="Share your experience with this property/service..."
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Pros (comma separated)</label>
            <Input
              placeholder="Professional service, Great location..."
              value={newReview.pros}
              onChange={(e) => setNewReview({ ...newReview, pros: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Cons (comma separated)</label>
            <Input
              placeholder="Price high, Maintenance needed..."
              value={newReview.cons}
              onChange={(e) => setNewReview({ ...newReview, cons: e.target.value })}
            />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleSubmitReview} variant="accent" className="flex-1">
              <Send className="h-4 w-4 mr-2" /> Submit Review
            </Button>
            <Button onClick={() => setShowWriteModal(false)} variant="outline">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>

      {/* Review Detail Modal */}
      <Modal
        isOpen={showDetailModal}
        onClose={() => { setShowDetailModal(false); setSelectedReview(null); }}
        title="Review Details"
        size="lg"
      >
        {selectedReview && (
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <img
                src={selectedReview.user.avatar}
                alt={selectedReview.user.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-slate-900">{selectedReview.user.name}</span>
                  {selectedReview.user.verified && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  {renderStars(selectedReview.rating, 'lg')}
                  <span className="text-sm text-slate-500">
                    {new Date(selectedReview.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{selectedReview.title}</h3>
            <p className="text-slate-600">{selectedReview.comment}</p>
            
            {selectedReview.pros.length > 0 && (
              <div>
                <p className="font-semibold text-green-600 mb-2">Pros:</p>
                <ul className="space-y-1">
                  {selectedReview.pros.map((pro) => (
                    <li key={pro} className="flex items-center gap-2 text-slate-600">
                      <ThumbsUp className="h-4 w-4 text-green-500" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedReview.cons.length > 0 && (
              <div>
                <p className="font-semibold text-red-600 mb-2">Cons:</p>
                <ul className="space-y-1">
                  {selectedReview.cons.map((con) => (
                    <li key={con} className="flex items-center gap-2 text-slate-600">
                      <ThumbsDown className="h-4 w-4 text-red-500" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedReview.response && (
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="font-semibold text-blue-900 mb-1">Response:</p>
                <p className="text-blue-800">{selectedReview.response.content}</p>
                <p className="text-sm text-blue-600 mt-2">
                  - {selectedReview.response.author} on {new Date(selectedReview.response.createdAt).toLocaleDateString()}
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}