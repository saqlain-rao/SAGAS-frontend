'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Map, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function HouseMapPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    plotSize: '5', plotUnit: 'marla', bedrooms: '3', bathrooms: '2', kitchen: '1',
    drawingRoom: '1', garage: false, garden: true, storeRoom: false, servantRoom: false, notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    setLoading(true);
    try {
      await api.post('/house-map', {
        plotSize: Number(form.plotSize),
        plotUnit: form.plotUnit,
        requirements: {
          bedrooms: Number(form.bedrooms),
          bathrooms: Number(form.bathrooms),
          kitchen: Number(form.kitchen),
          drawingRoom: Number(form.drawingRoom),
          garage: form.garage,
          garden: form.garden,
          storeRoom: form.storeRoom,
          servantRoom: form.servantRoom,
        },
        notes: form.notes,
      });
      setMessage('Request submitted! An architect will contact you soon.');
    } catch {
      setMessage('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <div className="text-center mb-10">
        <Map className="h-12 w-12 text-secondary mx-auto mb-4" />
        <h1 className="text-3xl font-bold">House Map Service</h1>
        <p className="text-muted-foreground mt-2">Get custom 2D & 3D floor plans from professional architects</p>
      </div>

      <Card className="mb-8 border-dashed border-secondary/30">
        <CardContent className="pt-6 flex items-center gap-4">
          <Sparkles className="h-8 w-8 text-accent flex-shrink-0" />
          <div>
            <p className="font-semibold">AI Floor Plan Generator</p>
            <p className="text-sm text-muted-foreground">Coming soon — AI-powered floor plan generation based on your requirements</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <CardTitle className="mb-6">Submit Your Requirements</CardTitle>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Plot Size" value={form.plotSize} onChange={(e) => setForm({ ...form, plotSize: e.target.value })} required />
              <div>
                <label className="block text-sm font-medium mb-1.5">Unit</label>
                <select value={form.plotUnit} onChange={(e) => setForm({ ...form, plotUnit: e.target.value })}
                  className="w-full rounded-xl border border-border px-4 py-2.5 bg-background">
                  <option value="marla">Marla</option>
                  <option value="kanal">Kanal</option>
                  <option value="sqft">Square Feet</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Input label="Bedrooms" type="number" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} />
              <Input label="Bathrooms" type="number" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} />
              <Input label="Kitchens" type="number" value={form.kitchen} onChange={(e) => setForm({ ...form, kitchen: e.target.value })} />
              <Input label="Drawing Rooms" type="number" value={form.drawingRoom} onChange={(e) => setForm({ ...form, drawingRoom: e.target.value })} />
            </div>
            <div className="flex flex-wrap gap-4">
              {(['garage', 'garden', 'storeRoom', 'servantRoom'] as const).map((key) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                    className="rounded border-border" />
                  <span className="text-sm capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                </label>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Additional Notes</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-border px-4 py-2.5 bg-background min-h-[100px]" placeholder="Any special requirements..." />
            </div>
            <Button type="submit" variant="secondary" loading={loading}>Submit Request</Button>
            {message && <p className="text-secondary font-medium">{message}</p>}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
