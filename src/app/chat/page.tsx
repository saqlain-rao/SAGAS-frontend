'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, Send, Phone, Video, MoreVertical, 
  Search, Check, Info, Plus, Mic 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface Message {
  _id: string;
  conversationId: string;
  senderId: string;
  sender: {
    _id: string;
    name: string;
    avatar: string;
    type: 'user' | 'agent' | 'admin';
  };
  content: string;
  type: 'text' | 'image' | 'file' | 'system';
  read: boolean;
  timestamp: Date;
  attachments?: {
    type: 'image' | 'file';
    url: string;
    name: string;
  }[];
}

interface Conversation {
  _id: string;
  participants: {
    _id: string;
    name: string;
    avatar: string;
    type: 'user' | 'agent' | 'admin';
    online: boolean;
    lastSeen?: Date;
  }[];
  lastMessage?: Message;
  unreadCount: number;
  type: 'property' | 'general' | 'support';
  relatedEntity?: {
    type: 'property' | 'service';
    id: string;
    name: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'property' | 'general'>('all');
  const [messageInput, setMessageInput] = useState('');
  const [typingIndicator, setTypingIndicator] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversations();
    // Simulate WebSocket connection
    const mockSocket = {
      connected: true,
      on: (event: string, callback: any) => {
        if (event === 'connect') {
          setTimeout(() => {
            setIsConnected(true);
            callback();
          }, 1000);
        }
        if (event === 'message') {
          // Simulate incoming message
          setTimeout(() => {
            callback({
              _id: 'new-' + Date.now(),
              conversationId: selectedConversation?._id,
              senderId: 'agent1',
              sender: {
                _id: 'agent1',
                name: 'Ahmed Khan',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                type: 'agent',
              },
              content: 'I received your message! Let me check the property details for you.',
              type: 'text',
              read: false,
              timestamp: new Date(),
            });
          }, 3000);
        }
      },
      emit: (event: string, data: any) => {
        console.log('Socket emit:', event, data);
      },
    };

    // Simulate socket connection
    mockSocket.on('connect', () => {
      console.log('Connected to chat server');
    });

    return () => {
      // Cleanup socket connection
      console.log('Disconnecting from chat server');
    };
  }, [selectedConversation]);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation._id);
    }
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await api.get('/chat/conversations');
      setConversations(response.data.data || mockConversations);
    } catch (error) {
      toast.error('Failed to load conversations');
      setConversations(mockConversations);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await api.get(`/chat/conversations/${conversationId}/messages`);
      setMessages(response.data.data || mockMessages);
    } catch (error) {
      toast.error('Failed to load messages');
      setMessages(mockMessages);
    }
  };

  const mockConversations: Conversation[] = [
    {
      _id: 'conv1',
      participants: [
        {
          _id: 'user1',
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
          type: 'user',
          online: true,
        },
        {
          _id: 'agent1',
          name: 'Ahmed Khan',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
          type: 'agent',
          online: true,
          lastSeen: new Date(),
        },
      ],
      lastMessage: {
        _id: 'msg1',
        conversationId: 'conv1',
        senderId: 'agent1',
        sender: {
          _id: 'agent1',
          name: 'Ahmed Khan',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
          type: 'agent',
        },
        content: 'I\'ll send you the property details shortly',
        type: 'text',
        read: true,
        timestamp: new Date('2024-01-28T14:30:00'),
      },
      unreadCount: 0,
      type: 'property',
      relatedEntity: {
        type: 'property',
        id: 'prop1',
        name: '5 Marla House in DHA Phase 6',
      },
      createdAt: new Date('2024-01-25'),
      updatedAt: new Date('2024-01-28'),
    },
    {
      _id: 'conv2',
      participants: [
        {
          _id: 'user1',
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
          type: 'user',
          online: true,
        },
        {
          _id: 'agent2',
          name: 'Sarah Ahmed',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
          type: 'agent',
          online: false,
          lastSeen: new Date('2024-01-27'),
        },
      ],
      lastMessage: {
        _id: 'msg2',
        conversationId: 'conv2',
        senderId: 'agent2',
        sender: {
          _id: 'agent2',
          name: 'Sarah Ahmed',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
          type: 'agent',
        },
        content: 'The apartment is still available for viewing',
        type: 'text',
        read: false,
        timestamp: new Date('2024-01-28T10:15:00'),
      },
      unreadCount: 2,
      type: 'property',
      relatedEntity: {
        type: 'property',
        id: 'prop2',
        name: 'Apartment in Bahria Town',
      },
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-28'),
    },
    {
      _id: 'conv3',
      participants: [
        {
          _id: 'user1',
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
          type: 'user',
          online: true,
        },
        {
          _id: 'support1',
          name: 'Support Team',
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200',
          type: 'admin',
          online: true,
        },
      ],
      lastMessage: {
        _id: 'msg3',
        conversationId: 'conv3',
        senderId: 'support1',
        sender: {
          _id: 'support1',
          name: 'Support Team',
          avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200',
          type: 'admin',
        },
        content: 'Your support ticket has been resolved',
        type: 'text',
        read: true,
        timestamp: new Date('2024-01-27T16:45:00'),
      },
      unreadCount: 0,
      type: 'support',
      createdAt: new Date('2024-01-25'),
      updatedAt: new Date('2024-01-27'),
    },
  ];

  const mockMessages: Message[] = [
    {
      _id: 'msg1',
      conversationId: 'conv1',
      senderId: 'user1',
      sender: {
        _id: 'user1',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
        type: 'user',
      },
      content: 'Hi, I\'m interested in the property you listed',
      type: 'text',
      read: true,
      timestamp: new Date('2024-01-28T14:00:00'),
    },
    {
      _id: 'msg2',
      conversationId: 'conv1',
      senderId: 'agent1',
      sender: {
        _id: 'agent1',
        name: 'Ahmed Khan',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        type: 'agent',
      },
      content: 'Hello! Yes, the property is still available. Would you like to schedule a visit?',
      type: 'text',
      read: true,
      timestamp: new Date('2024-01-28T14:15:00'),
    },
    {
      _id: 'msg3',
      conversationId: 'conv1',
      senderId: 'user1',
      sender: {
        _id: 'user1',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
        type: 'user',
      },
      content: 'Yes, that would be great. Can you send me more details?',
      type: 'text',
      read: true,
      timestamp: new Date('2024-01-28T14:20:00'),
    },
    {
      _id: 'msg4',
      conversationId: 'conv1',
      senderId: 'agent1',
      sender: {
        _id: 'agent1',
        name: 'Ahmed Khan',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        type: 'agent',
      },
      content: 'I\'ll send you the property details shortly',
      type: 'text',
      read: true,
      timestamp: new Date('2024-01-28T14:30:00'),
    },
  ];

  const sendMessage = async () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      _id: 'new-' + Date.now(),
      conversationId: selectedConversation._id,
      senderId: 'user1',
      sender: {
        _id: 'user1',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
        type: 'user',
      },
      content: messageInput,
      type: 'text',
      read: false,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');

    try {
      await api.post(`/chat/conversations/${selectedConversation._id}/messages`, {
        content: messageInput,
        type: 'text',
      });
      
      // Update conversation's last message
      setConversations(conversations.map(conv => 
        conv._id === selectedConversation._id 
          ? { ...conv, lastMessage: newMessage, updatedAt: new Date() }
          : conv
      ));
    } catch (error) {
      toast.error('Failed to send message');
    }
  };

  const markAsRead = async (conversationId: string) => {
    try {
      await api.patch(`/chat/conversations/${conversationId}/read`);
      setConversations(conversations.map(conv => 
        conv._id === conversationId ? { ...conv, unreadCount: 0 } : conv
      ));
    } catch (error) {
      toast.error('Failed to mark as read');
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.participants.some(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesFilter = filter === 'all' || 
      (filter === 'unread' && conv.unreadCount > 0) ||
      (filter === 'property' && conv.type === 'property') ||
      (filter === 'general' && conv.type === 'general');
    return matchesSearch && matchesFilter;
  });

  const getOtherParticipant = (conversation: Conversation) => {
    return conversation.participants.find(p => p.type !== 'user') || conversation.participants[0];
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-black">Messages</h1>
                <p className="text-slate-300 text-sm">Real-time chat with agents and support</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${
                isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
                <span className="text-sm">{isConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-120px)]">
          {/* Conversations List */}
          <Card className="flex flex-col h-full">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setFilter('all')}
                  variant={filter === 'all' ? 'accent' : 'outline'}
                  size="sm"
                  className={filter === 'all' ? 'bg-amber-500' : ''}
                >
                  All
                </Button>
                <Button
                  onClick={() => setFilter('unread')}
                  variant={filter === 'unread' ? 'accent' : 'outline'}
                  size="sm"
                  className={filter === 'unread' ? 'bg-amber-500' : ''}
                >
                  Unread
                </Button>
                <Button
                  onClick={() => setFilter('property')}
                  variant={filter === 'property' ? 'accent' : 'outline'}
                  size="sm"
                  className={filter === 'property' ? 'bg-amber-500' : ''}
                >
                  Property
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-0">
              {loading ? (
                <div className="space-y-2 p-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-16 bg-slate-200 rounded-xl animate-pulse" />
                  ))}
                </div>
              ) : filteredConversations.length === 0 ? (
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 mx-auto text-slate-300 mb-2" />
                  <p className="text-slate-500">No conversations found</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => {
                    const otherParticipant = getOtherParticipant(conversation);
                    return (
                      <button
                        key={conversation._id}
                        onClick={() => {
                          setSelectedConversation(conversation);
                          if (conversation.unreadCount > 0) {
                            markAsRead(conversation._id);
                          }
                        }}
                        className={`w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                          selectedConversation?._id === conversation._id ? 'bg-amber-50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <img
                              src={otherParticipant.avatar}
                              alt={otherParticipant.name}
                              className="w-12 h-12 rounded-full object-cover"
                            />
                            {otherParticipant.online && (
                              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-slate-900 truncate">{otherParticipant.name}</span>
                              <span className="text-xs text-slate-500">
                                {conversation.lastMessage 
                                  ? new Date(conversation.lastMessage.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                                  : ''
                                }
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 truncate">
                              {conversation.lastMessage?.content || 'No messages yet'}
                            </p>
                            {conversation.relatedEntity && (
                              <Badge 
                                text={conversation.relatedEntity.name} 
                                variant="info" 
                                size="sm"
                                className="mt-1"
                              />
                            )}
                          </div>
                          {conversation.unreadCount > 0 && (
                            <div className="flex items-center justify-center w-6 h-6 bg-amber-500 rounded-full text-white text-xs font-bold">
                              {conversation.unreadCount}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Chat Area */}
          {selectedConversation ? (
            <Card className="lg:col-span-2 flex flex-col h-full">
              <CardHeader className="pb-4 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {selectedConversation.relatedEntity && (
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                        <Info className="h-5 w-5" />
                      </div>
                    )}
                    <div>
                      <h2 className="font-bold text-slate-900">
                        {getOtherParticipant(selectedConversation).name}
                      </h2>
                      {selectedConversation.relatedEntity && (
                        <p className="text-sm text-slate-500">{selectedConversation.relatedEntity.name}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  {messages.map((message) => {
                    const isOwn = message.sender.type === 'user';
                    return (
                      <motion.div
                        key={message._id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`flex items-start gap-2 max-w-[70%] ${isOwn ? 'flex-row-reverse' : ''}`}>
                          <img
                            src={message.sender.avatar}
                            alt={message.sender.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <div className={`px-4 py-2 rounded-2xl ${
                              isOwn 
                                ? 'bg-amber-500 text-white' 
                                : 'bg-slate-200 text-slate-900'
                            }`}>
                              <p className="text-sm">{message.content}</p>
                            </div>
                            <div className={`flex items-center gap-1 mt-1 text-xs text-slate-500 ${isOwn ? 'justify-end' : ''}`}>
                              <span>{new Date(message.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                              {isOwn && (
                                <Check className={`h-3 w-3 ${message.read ? 'text-blue-500' : 'text-slate-400'}`} />
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                  {typingIndicator && (
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
                      </div>
                      <span>typing...</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </CardContent>
              <CardHeader className="pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                  <div className="flex-1 relative">
                    <Input
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="pr-12"
                    />
                    <Button
                      onClick={sendMessage}
                      variant="accent"
                      size="sm"
                      className="absolute right-1 top-1 bottom-1"
                      disabled={!messageInput.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button variant="outline" size="sm">
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ) : (
            <Card className="lg:col-span-2 flex items-center justify-center h-full">
              <div className="text-center">
                <MessageCircle className="h-16 w-16 mx-auto text-slate-300 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Select a conversation</h3>
                <p className="text-slate-500">Choose a conversation from the list to start chatting</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}