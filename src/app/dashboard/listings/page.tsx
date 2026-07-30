'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Eye, Edit3, Trash2, Zap, PlusCircle, Building2, Calendar, PhoneCall, TrendingUp } from 'lucide-react';
import { IProperty } from '@/shared/types';

export default function SellerListingsDashboard() {
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [stats, setStats] = useState({
    totalListings: 0,
    publishedListings: 0,
    draftListings: 0,
    totalViews: 0,
    visitsCount: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchSellerData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/properties/seller/mine', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setProperties(data.data.properties || []);
        setStats(data.data.stats || {});
      }
    } catch {
      console.error('Failed to load seller properties');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellerData();
  }, []);

  const handleBoost = async (id: string) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:5000/api/properties/${id}/boost`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ tier: 'featured' }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Listing boosted to Featured!');
        fetchSellerData();
      }
    } catch {
      alert('Boost failed');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    try {
      const token = localStorage.getItem('token');
      await fetch(`http://localhost:5000/api/properties/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchSellerData();
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Seller Dashboard</span>
            <h1 className="text-3xl font-black tracking-tight text-white mt-1">My Property Listings</h1>
          </div>
          <Link href="/sell-property">
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl px-5 py-3 shadow-lg shadow-emerald-900/30 flex items-center gap-2">
              <PlusCircle className="h-5 w-5" /> Add New Listing
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">Total Properties</p>
            <h3 className="text-3xl font-black text-white mt-2">{stats.totalListings}</h3>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">Total Views</p>
            <h3 className="text-3xl font-black text-emerald-400 mt-2">{stats.totalViews}</h3>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">Visit Inquiries</p>
            <h3 className="text-3xl font-black text-teal-300 mt-2">{stats.visitsCount}</h3>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl">
            <p className="text-xs font-bold text-slate-400 uppercase">Active Status</p>
            <h3 className="text-3xl font-black text-emerald-400 mt-2">{stats.publishedListings} Live</h3>
          </div>
        </div>

        {/* Properties Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-6">Manage Listings</h3>

          {loading ? (
            <p className="text-slate-400 text-center py-8">Loading listings...</p>
          ) : properties.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
              <Building2 className="h-12 w-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-300 font-semibold">No property listings found</p>
              <p className="text-xs text-slate-500 mt-1 mb-4">Post your first property to start receiving buyer inquiries</p>
              <Link href="/sell-property">
                <Button className="bg-emerald-600 hover:bg-emerald-500 rounded-xl text-sm font-bold">Post Property</Button>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-800/80 text-xs font-bold uppercase text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-4 px-4">Property</th>
                    <th className="py-4 px-4">City / Location</th>
                    <th className="py-4 px-4">Price</th>
                    <th className="py-4 px-4">Tier / Views</th>
                    <th className="py-4 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {properties.map((p) => (
                    <tr key={p._id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=200'}
                            alt={p.title}
                            className="h-12 w-12 object-cover rounded-xl border border-slate-700"
                          />
                          <div>
                            <p className="font-bold text-white line-clamp-1">{p.title}</p>
                            <span className="text-xs text-slate-400 capitalize">{p.type} • {p.purpose}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <p className="font-medium text-slate-200">{p.city}</p>
                        <p className="text-xs text-slate-400">{p.area}</p>
                      </td>
                      <td className="py-4 px-4 font-bold text-emerald-400">
                        PKR {p.price.toLocaleString()}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                            p.isFeatured ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {p.listingTier || 'Standard'}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5" /> {p.views || 0}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleBoost(p._id)}
                            title="Boost Listing"
                            className="p-2 rounded-xl bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 border border-amber-500/20"
                          >
                            <Zap className="h-4 w-4" />
                          </button>
                          <Link href={`/properties/${p._id}`}>
                            <button title="View Live" className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700">
                              <Eye className="h-4 w-4" />
                            </button>
                          </Link>
                          <button
                            onClick={() => handleDelete(p._id)}
                            title="Delete"
                            className="p-2 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
