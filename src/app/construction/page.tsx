'use client';

import { useState } from 'react';
import { CONSTRUCTION_PACKAGES } from '@/shared/constants';
import { Hammer, Calculator } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import { formatPrice } from '@/lib/utils';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ConstructionPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [calc, setCalc] = useState({ plotSize: '5', plotUnit: 'marla', packageType: 'grey_structure', city: 'Karachi' });
  const [result, setResult] = useState<{ estimatedCost: number; materials: Record<string, number>; timeline: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCalculate = async () => {
    const { data } = await api.post('/construction/calculate', {
      plotSize: Number(calc.plotSize),
      plotUnit: calc.plotUnit,
      packageType: calc.packageType,
      city: calc.city,
    });
    setResult(data.data);
  };

  const handleOrder = async (pkg: typeof CONSTRUCTION_PACKAGES[0]) => {
    if (!user) { router.push('/login'); return; }
    setLoading(true);
    try {
      await api.post('/construction', {
        packageType: pkg.id,
        title: pkg.name,
        description: pkg.description,
        plotSize: Number(calc.plotSize),
        plotUnit: calc.plotUnit,
        city: calc.city,
        estimatedCost: result?.estimatedCost || pkg.startingPrice,
      });
      setMessage('Construction order submitted successfully!');
    } catch {
      setMessage('Failed to submit order. Please login and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">Construction Services</h1>
        <p className="text-muted-foreground mt-1">From grey structure to luxury turnkey projects</p>
      </div>

      <div id="calculator" className="mb-16">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="h-6 w-6 text-secondary" />
              <CardTitle>Construction Cost Calculator</CardTitle>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <Input label="Plot Size" value={calc.plotSize} onChange={(e) => setCalc({ ...calc, plotSize: e.target.value })} />
              <div>
                <label className="block text-sm font-medium mb-1.5">Unit</label>
                <select value={calc.plotUnit} onChange={(e) => setCalc({ ...calc, plotUnit: e.target.value })}
                  className="w-full rounded-xl border border-border px-4 py-2.5 bg-background">
                  <option value="marla">Marla</option>
                  <option value="kanal">Kanal</option>
                  <option value="sqft">Sq Ft</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Package</label>
                <select value={calc.packageType} onChange={(e) => setCalc({ ...calc, packageType: e.target.value })}
                  className="w-full rounded-xl border border-border px-4 py-2.5 bg-background">
                  <option value="grey_structure">Grey Structure</option>
                  <option value="turnkey">Turnkey</option>
                  <option value="luxury_home">Luxury Home</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
              <Input label="City" value={calc.city} onChange={(e) => setCalc({ ...calc, city: e.target.value })} />
            </div>
            <Button variant="secondary" onClick={handleCalculate}>Calculate Cost</Button>
            {result && (
              <div className="mt-6 p-4 rounded-xl bg-secondary/5 border border-secondary/20">
                <p className="text-2xl font-bold text-secondary">{formatPrice(result.estimatedCost)}</p>
                <p className="text-sm text-muted-foreground mt-1">Estimated cost • Timeline: {result.timeline}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 text-sm">
                  {Object.entries(result.materials).map(([k, v]) => (
                    <div key={k} className="p-2 rounded-lg bg-muted capitalize"><span className="font-medium">{k}:</span> {v}</div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CONSTRUCTION_PACKAGES.map((pkg) => (
          <Card key={pkg.id} className="hover:border-secondary transition-colors">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-secondary/10"><Hammer className="h-6 w-6 text-secondary" /></div>
                <div>
                  <CardTitle>{pkg.name}</CardTitle>
                  <p className="text-secondary font-bold">{formatPrice(pkg.startingPrice)}+</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
              <Button variant="secondary" onClick={() => handleOrder(pkg)} loading={loading}>Get Quote</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {message && <p className="mt-6 text-center text-secondary font-medium">{message}</p>}
    </div>
  );
}
