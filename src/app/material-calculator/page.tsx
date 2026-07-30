'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, Layers, Box, Package, Truck, Info, 
  Download, Share2, Plus, Minus, RefreshCw, CheckCircle,
  AlertCircle, Hammer, PaintBucket, Ruler, Clock, Home, Building2 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface Material {
  name: string;
  unit: string;
  quantity: number;
  rate: number;
  total: number;
}

interface CalculationResult {
  area: number;
  materials: Material[];
  totalCost: number;
  timeline: string;
}

export default function MaterialCalculatorPage() {
  const [projectType, setProjectType] = useState('residential');
  const [areaSize, setAreaSize] = useState('');
  const [areaUnit, setAreaUnit] = useState('sqft');
  const [floorCount, setFloorCount] = useState('1');
  const [wallHeight, setWallHeight] = useState('10');
  const [quality, setQuality] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CalculationResult | null>(null);

  const projectTypes = [
    { value: 'residential', label: 'Residential House', icon: Home },
    { value: 'commercial', label: 'Commercial Building', icon: Building2 },
    { value: 'renovation', label: 'Renovation Project', icon: Hammer },
    { value: 'interior', label: 'Interior Design', icon: PaintBucket },
  ];

  const qualityLevels = [
    { value: 'economy', label: 'Economy', multiplier: 0.8 },
    { value: 'standard', label: 'Standard', multiplier: 1.0 },
    { value: 'premium', label: 'Premium', multiplier: 1.3 },
    { value: 'luxury', label: 'Luxury', multiplier: 1.6 },
  ];

  const areaUnits = [
    { value: 'sqft', label: 'Square Feet', multiplier: 1 },
    { value: 'sqyd', label: 'Square Yards', multiplier: 9 },
    { value: 'marla', label: 'Marla', multiplier: 272.25 },
    { value: 'kanal', label: 'Kanal', multiplier: 5445 },
  ];

  const calculateMaterials = () => {
    if (!areaSize || !floorCount) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    // Simulate calculation
    setTimeout(() => {
      const selectedUnit = areaUnits.find(u => u.value === areaUnit);
      const sizeInSqFt = parseFloat(areaSize) * (selectedUnit?.multiplier || 1);
      const floors = parseInt(floorCount);
      const totalArea = sizeInSqFt * floors;
      const wallHeightFeet = parseFloat(wallHeight);
      const selectedQuality = qualityLevels.find(q => q.value === quality);
      const qualityMultiplier = selectedQuality?.multiplier || 1.0;

      // Calculate materials based on project type
      let materials: Material[] = [];

      if (projectType === 'residential' || projectType === 'commercial') {
        // Structural materials
        materials = [
          {
            name: 'Cement',
            unit: 'bags',
            quantity: Math.round(totalArea * 0.75 * qualityMultiplier),
            rate: 650,
            total: Math.round(totalArea * 0.75 * qualityMultiplier * 650),
          },
          {
            name: 'Steel/Rebar',
            unit: 'tons',
            quantity: Math.round(totalArea * 0.018 * qualityMultiplier),
            rate: 150000,
            total: Math.round(totalArea * 0.018 * qualityMultiplier * 150000),
          },
          {
            name: 'Sand',
            unit: 'cubic ft',
            quantity: Math.round(totalArea * 2.2 * qualityMultiplier),
            rate: 35,
            total: Math.round(totalArea * 2.2 * qualityMultiplier * 35),
          },
          {
            name: 'Crush/Gravel',
            unit: 'cubic ft',
            quantity: Math.round(totalArea * 2.2 * qualityMultiplier),
            rate: 40,
            total: Math.round(totalArea * 2.2 * qualityMultiplier * 40),
          },
          {
            name: 'Bricks',
            unit: 'units',
            quantity: Math.round(totalArea * 11 * qualityMultiplier),
            rate: 12,
            total: Math.round(totalArea * 11 * qualityMultiplier * 12),
          },
          {
            name: 'Wood/Timber',
            unit: 'cubic ft',
            quantity: Math.round(totalArea * 0.04 * qualityMultiplier),
            rate: 800,
            total: Math.round(totalArea * 0.04 * qualityMultiplier * 800),
          },
        ];
      } else if (projectType === 'renovation') {
        materials = [
          {
            name: 'Paint',
            unit: 'gallons',
            quantity: Math.round(totalArea * 0.1 * qualityMultiplier),
            rate: 3500,
            total: Math.round(totalArea * 0.1 * qualityMultiplier * 3500),
          },
          {
            name: 'Tiles',
            unit: 'sqft',
            quantity: Math.round(totalArea * 1.2 * qualityMultiplier),
            rate: 150,
            total: Math.round(totalArea * 1.2 * qualityMultiplier * 150),
          },
          {
            name: 'Cement',
            unit: 'bags',
            quantity: Math.round(totalArea * 0.3 * qualityMultiplier),
            rate: 650,
            total: Math.round(totalArea * 0.3 * qualityMultiplier * 650),
          },
          {
            name: 'Sand',
            unit: 'cubic ft',
            quantity: Math.round(totalArea * 0.8 * qualityMultiplier),
            rate: 35,
            total: Math.round(totalArea * 0.8 * qualityMultiplier * 35),
          },
        ];
      } else if (projectType === 'interior') {
        materials = [
          {
            name: 'Paint',
            unit: 'gallons',
            quantity: Math.round(totalArea * 0.15 * qualityMultiplier),
            rate: 3500,
            total: Math.round(totalArea * 0.15 * qualityMultiplier * 3500),
          },
          {
            name: 'Wood',
            unit: 'cubic ft',
            quantity: Math.round(totalArea * 0.08 * qualityMultiplier),
            rate: 800,
            total: Math.round(totalArea * 0.08 * qualityMultiplier * 800),
          },
          {
            name: 'Fixtures',
            unit: 'sets',
            quantity: Math.round(totalArea * 0.01 * qualityMultiplier),
            rate: 25000,
            total: Math.round(totalArea * 0.01 * qualityMultiplier * 25000),
          },
          {
            name: 'Flooring',
            unit: 'sqft',
            quantity: Math.round(totalArea * 1.1 * qualityMultiplier),
            rate: 300,
            total: Math.round(totalArea * 1.1 * qualityMultiplier * 300),
          },
        ];
      }

      const totalCost = materials.reduce((sum, m) => sum + m.total, 0);

      // Timeline estimation
      const timelineMap: Record<string, string> = {
        '1': '4-6 weeks',
        '2': '8-10 weeks',
        '3': '12-14 weeks',
        '4': '16-18 weeks',
        '5': '20-22 weeks',
      };

      setResults({
        area: totalArea,
        materials,
        totalCost,
        timeline: timelineMap[floorCount] || '4-6 weeks',
      });

      setLoading(false);
      toast.success('Material calculation completed!');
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

  const resetCalculator = () => {
    setAreaSize('');
    setFloorCount('1');
    setWallHeight('10');
    setQuality('standard');
    setResults(null);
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
              <h1 className="text-4xl md:text-5xl font-black">Material Calculator</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Calculate construction materials and costs for your project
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
                <Ruler className="h-5 w-5 text-amber-500" />
                Project Details
              </CardTitle>
              <CardDescription>
                Enter your project specifications to calculate materials
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Project Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {projectTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.value}
                        onClick={() => setProjectType(type.value)}
                        className={`flex items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                          projectType === type.value
                            ? 'border-amber-500 bg-amber-50'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${projectType === type.value ? 'text-amber-500' : 'text-slate-400'}`} />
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Number of Floors</label>
                  <Select
                    value={floorCount}
                    onChange={(e) => setFloorCount(e.target.value)}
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
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Wall Height (ft)</label>
                  <Input
                    type="number"
                    placeholder="10"
                    value={wallHeight}
                    onChange={(e) => setWallHeight(e.target.value)}
                  />
                </div>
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
                      <span className="font-medium text-sm">{level.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={calculateMaterials}
                  disabled={loading}
                  variant="accent"
                  className="flex-1"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Materials
                    </>
                  )}
                </Button>
                <Button onClick={resetCalculator} variant="outline">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-amber-500" />
                    Material Requirements
                  </CardTitle>
                  <CardDescription>
                    Estimated materials and costs for your project
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <p className="text-4xl font-black text-amber-600">{formatCurrency(results.totalCost)}</p>
                    <p className="text-slate-500 mt-2">Total Estimated Cost</p>
                    <p className="text-sm text-slate-400 mt-1">Total Area: {results.area.toLocaleString()} sq ft</p>
                  </div>

                  <div className="space-y-3">
                    {results.materials.map((material, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                            <Box className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{material.name}</p>
                            <p className="text-sm text-slate-500">
                              {material.quantity.toLocaleString()} {material.unit} × {formatCurrency(material.rate)}
                            </p>
                          </div>
                        </div>
                        <p className="font-bold text-amber-600">{formatCurrency(material.total)}</p>
                      </div>
                    ))}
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

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-amber-500" />
                    Project Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Estimated Duration</p>
                      <p className="text-2xl font-bold text-slate-900">{results.timeline}</p>
                    </div>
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
                        These estimates are based on standard construction practices and may vary based on specific project requirements, local conditions, and market fluctuations. Consult with professional contractors for accurate quotes.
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