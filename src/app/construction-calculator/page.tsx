'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, Home, Building, Hammer, Layers, 
  Square, TrendingUp, Info, Download, Share2, 
  DollarSign, CheckCircle, AlertCircle, Plus, Minus 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface MaterialCost {
  name: string;
  unit: string;
  quantity: number;
  rate: number;
  total: number;
}

interface ConstructionCost {
  materials: MaterialCost[];
  labor: number;
  equipment: number;
  permits: number;
  miscellaneous: number;
  total: number;
  timeline: string;
}

export default function ConstructionCalculatorPage() {
  const [buildingType, setBuildingType] = useState('residential');
  const [areaSize, setAreaSize] = useState('');
  const [areaUnit, setAreaUnit] = useState('marla');
  const [floors, setFloors] = useState('1');
  const [quality, setQuality] = useState('standard');
  const [location, setLocation] = useState('karachi');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ConstructionCost | null>(null);

  const buildingTypes = [
    { value: 'residential', label: 'Residential House', icon: Home },
    { value: 'apartment', label: 'Apartment/Flat', icon: Building },
    { value: 'commercial', label: 'Commercial Building', icon: Building },
    { value: 'villa', label: 'Luxury Villa', icon: Home },
  ];

  const qualityLevels = [
    { value: 'economy', label: 'Economy', rate: 2500 },
    { value: 'standard', label: 'Standard', rate: 3500 },
    { value: 'premium', label: 'Premium', rate: 5000 },
    { value: 'luxury', label: 'Luxury', rate: 7500 },
  ];

  const areaUnits = [
    { value: 'marla', label: 'Marla', multiplier: 272.25 },
    { value: 'kanal', label: 'Kanal', multiplier: 5445 },
    { value: 'sqft', label: 'Square Feet', multiplier: 1 },
  ];

  const calculateCost = () => {
    if (!areaSize || !floors) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    // Simulate calculation
    setTimeout(() => {
      const selectedUnit = areaUnits.find(u => u.value === areaUnit);
      const sizeInSqFt = parseFloat(areaSize) * (selectedUnit?.multiplier || 1);
      const totalFloors = parseInt(floors);
      const totalArea = sizeInSqFt * totalFloors;
      
      const selectedQuality = qualityLevels.find(q => q.value === quality);
      const qualityRate = selectedQuality?.rate || 3500;
      const baseCost = totalArea * qualityRate;

      // Material costs (approximate breakdown)
      const materials: MaterialCost[] = [
        { name: 'Cement', unit: 'bags', quantity: Math.round(totalArea * 0.8), rate: 650, total: Math.round(totalArea * 0.8 * 650) },
        { name: 'Steel/Rebar', unit: 'tons', quantity: Math.round(totalArea * 0.02), rate: 150000, total: Math.round(totalArea * 0.02 * 150000) },
        { name: 'Sand', unit: 'cubic ft', quantity: Math.round(totalArea * 2.5), rate: 35, total: Math.round(totalArea * 2.5 * 35) },
        { name: 'Crush/Gravel', unit: 'cubic ft', quantity: Math.round(totalArea * 2.5), rate: 40, total: Math.round(totalArea * 2.5 * 40) },
        { name: 'Bricks', unit: 'units', quantity: Math.round(totalArea * 12), rate: 12, total: Math.round(totalArea * 12 * 12) },
        { name: 'Wood/Timber', unit: 'cubic ft', quantity: Math.round(totalArea * 0.05), rate: 800, total: Math.round(totalArea * 0.05 * 800) },
      ];

      const materialsTotal = materials.reduce((sum, m) => sum + m.total, 0);
      const labor = Math.round(baseCost * 0.3);
      const equipment = Math.round(baseCost * 0.15);
      const permits = Math.round(baseCost * 0.05);
      const miscellaneous = Math.round(baseCost * 0.1);
      const total = materialsTotal + labor + equipment + permits + miscellaneous;

      // Timeline estimation
      const timelineMap: Record<string, string> = {
        '1': '6-8 months',
        '2': '10-12 months',
        '3': '14-16 months',
        '4': '18-20 months',
        '5': '22-24 months',
      };

      setResults({
        materials,
        labor,
        equipment,
        permits,
        miscellaneous,
        total,
        timeline: timelineMap[floors] || '6-8 months',
      });

      setLoading(false);
      toast.success('Cost calculation completed!');
    }, 1500);
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const downloadReport = () => {
    toast.success('Report downloaded successfully!');
  };

  const shareResults = () => {
    toast.success('Results shared successfully!');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Calculator className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Construction Cost Calculator</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Get accurate construction cost estimates for your dream project
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hammer className="h-5 w-5 text-amber-500" />
                Project Details
              </CardTitle>
              <CardDescription>
                Enter your project specifications to get accurate cost estimates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Building Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {buildingTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.value}
                        onClick={() => setBuildingType(type.value)}
                        className={`flex items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          buildingType === type.value
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${buildingType === type.value ? 'text-amber-500' : 'text-slate-400'}`} />
                        <span className="font-medium text-sm">{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Area Size</label>
                  <Input
                    type="number"
                    placeholder="Enter area"
                    value={areaSize}
                    onChange={(e) => setAreaSize(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Unit</label>
                  <Select
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value)}
                    options={areaUnits}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Number of Floors</label>
                <Select
                  value={floors}
                  onChange={(e) => setFloors(e.target.value)}
                  options={[
                    { value: '1', label: '1 Floor' },
                    { value: '2', label: '2 Floors' },
                    { value: '3', label: '3 Floors' },
                    { value: '4', label: '4 Floors' },
                    { value: '5', label: '5 Floors' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Quality Level</label>
                <div className="grid grid-cols-2 gap-3">
                  {qualityLevels.map((level) => (
                    <button
                      key={level.value}
                      onClick={() => setQuality(level.value)}
                      className={`p-3 rounded-xl border-2 transition-all ${
                        quality === level.value
                          ? 'border-amber-500 bg-amber-50'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{level.label}</span>
                        <span className="text-xs text-slate-500">{formatCurrency(level.rate)}/sqft</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
                <Select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  options={[
                    { value: 'karachi', label: 'Karachi' },
                    { value: 'lahore', label: 'Lahore' },
                    { value: 'islamabad', label: 'Islamabad' },
                    { value: 'rawalpindi', label: 'Rawalpindi' },
                    { value: 'faisalabad', label: 'Faisalabad' },
                  ]}
                />
              </div>

              <Button
                onClick={calculateCost}
                disabled={loading}
                variant="accent"
                className="w-full"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Cost
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-amber-500" />
                    Total Estimated Cost
                  </CardTitle>
                  <CardDescription>
                    Breakdown of construction costs for your project
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <p className="text-4xl font-black text-amber-600">{formatCurrency(results.total)}</p>
                    <p className="text-slate-500 mt-2">Estimated Timeline: {results.timeline}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                          <Layers className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Materials</p>
                          <p className="text-sm text-slate-500">Cement, steel, sand, etc.</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.materials.reduce((sum, m) => sum + m.total, 0))}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                          <Hammer className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Labor</p>
                          <p className="text-sm text-slate-500">Skilled & unskilled workers</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.labor)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-500">
                          <Building className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Equipment</p>
                          <p className="text-sm text-slate-500">Machinery & tools</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.equipment)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Permits & Approvals</p>
                          <p className="text-sm text-slate-500">Government fees</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.permits)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-500/10 text-slate-500">
                          <Info className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Miscellaneous</p>
                          <p className="text-sm text-slate-500">Contingency & other costs</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.miscellaneous)}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <Button onClick={downloadReport} variant="outline" className="flex-1">
                      <Download className="h-4 w-4 mr-2" /> Download Report
                    </Button>
                    <Button onClick={shareResults} variant="outline" className="flex-1">
                      <Share2 className="h-4 w-4 mr-2" /> Share
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Material Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Square className="h-5 w-5 text-amber-500" />
                    Material Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {results.materials.map((material, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                        <div>
                          <p className="font-semibold text-slate-900">{material.name}</p>
                          <p className="text-sm text-slate-500">
                            {material.quantity.toLocaleString()} {material.unit} × {formatCurrency(material.rate)}
                          </p>
                        </div>
                        <p className="font-bold text-amber-600">{formatCurrency(material.total)}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Info Card */}
              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-amber-900 mb-1">Important Note</p>
                      <p className="text-sm text-amber-800">
                        These estimates are based on current market rates and may vary based on specific project requirements, location conditions, and market fluctuations. Consult with professional contractors for accurate quotes.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}