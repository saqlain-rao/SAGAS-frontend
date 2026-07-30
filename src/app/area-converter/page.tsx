'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, RefreshCw, Square, ArrowRightLeft, 
  Info, Copy, CheckCircle, AlertCircle, History 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface ConversionResult {
  original: { value: number; unit: string };
  converted: { value: number; unit: string };
  formula: string;
}

interface ConversionHistory {
  id: string;
  original: { value: number; unit: string };
  converted: { value: number; unit: string };
  timestamp: Date;
}

const areaUnits = [
  { value: 'sqft', label: 'Square Feet (sq ft)', multiplier: 1 },
  { value: 'sqyd', label: 'Square Yards (sq yd)', multiplier: 9 },
  { value: 'marla', label: 'Marla', multiplier: 272.25 },
  { value: 'kanal', label: 'Kanal', multiplier: 5445 },
  { value: 'acre', label: 'Acre', multiplier: 43560 },
  { value: 'hectare', label: 'Hectare', multiplier: 107639 },
  { value: 'sqm', label: 'Square Meters (sq m)', multiplier: 10.764 },
  { value: 'gaj', label: 'Gaj', multiplier: 8.91 },
];

export default function AreaConverterPage() {
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('marla');
  const [toUnit, setToUnit] = useState('sqft');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [history, setHistory] = useState<ConversionHistory[]>([]);
  const [copied, setCopied] = useState(false);

  const convertArea = () => {
    if (!value) {
      toast.error('Please enter a value to convert');
      return;
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0) {
      toast.error('Please enter a valid positive number');
      return;
    }

    const fromMultiplier = areaUnits.find(u => u.value === fromUnit)?.multiplier || 1;
    const toMultiplier = areaUnits.find(u => u.value === toUnit)?.multiplier || 1;
    
    // Convert to square feet first, then to target unit
    const valueInSqFt = numValue * fromMultiplier;
    const convertedValue = valueInSqFt / toMultiplier;

    const formula = `${numValue} ${fromUnit} × ${fromMultiplier} ÷ ${toMultiplier} = ${convertedValue.toFixed(4)} ${toUnit}`;

    setResult({
      original: { value: numValue, unit: fromUnit },
      converted: { value: convertedValue, unit: toUnit },
      formula,
    });

    // Add to history
    const newHistory: ConversionHistory = {
      id: Date.now().toString(),
      original: { value: numValue, unit: fromUnit },
      converted: { value: convertedValue, unit: toUnit },
      timestamp: new Date(),
    };

    setHistory(prev => [newHistory, ...prev].slice(0, 10));
    toast.success('Conversion completed!');
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const copyResult = () => {
    if (result) {
      navigator.clipboard.writeText(`${result.converted.value.toFixed(4)} ${result.converted.unit}`);
      setCopied(true);
      toast.success('Result copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    toast.success('History cleared');
  };

  const loadFromHistory = (item: ConversionHistory) => {
    setValue(item.original.value.toString());
    setFromUnit(item.original.unit);
    setToUnit(item.converted.unit);
    setResult({
      original: item.original,
      converted: item.converted,
      formula: `${item.original.value} ${item.original.unit} = ${item.converted.value.toFixed(4)} ${item.converted.unit}`,
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(2)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(2)}K`;
    }
    return num.toFixed(4);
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
              <h1 className="text-4xl md:text-5xl font-black">Area Unit Converter</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Convert between Pakistani area units: Marla, Kanal, Square Feet, and more
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Converter */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Square className="h-5 w-5 text-amber-500" />
                  Area Converter
                </CardTitle>
                <CardDescription>
                  Convert between different area measurement units
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Enter Value</label>
                  <Input
                    type="number"
                    placeholder="Enter area value"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                  />
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">From</label>
                    <Select
                      value={fromUnit}
                      onChange={(e) => setFromUnit(e.target.value)}
                      options={areaUnits}
                    />
                  </div>
                  
                  <button
                    onClick={swapUnits}
                    className="mt-6 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    <ArrowRightLeft className="h-5 w-5 text-slate-600" />
                  </button>
                  
                  <div className="flex-1">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">To</label>
                    <Select
                      value={toUnit}
                      onChange={(e) => setToUnit(e.target.value)}
                      options={areaUnits}
                    />
                  </div>
                </div>

                <Button
                  onClick={convertArea}
                  variant="accent"
                  className="w-full"
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Convert
                </Button>

                {result && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-2 border-amber-200"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-slate-600 mb-1">Result</p>
                        <p className="text-3xl font-black text-amber-600">
                          {formatNumber(result.converted.value)} {result.converted.unit}
                        </p>
                      </div>
                      <Button
                        onClick={copyResult}
                        variant="outline"
                        size="sm"
                        className="border-amber-500 text-amber-600"
                      >
                        {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    
                    <div className="bg-white p-4 rounded-lg border border-slate-200">
                      <p className="text-sm text-slate-600 mb-2">Calculation Formula:</p>
                      <p className="font-mono text-sm text-slate-800">{result.formula}</p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                      <RefreshCw className="h-4 w-4" />
                      <span>
                        {result.original.value} {result.original.unit} = {result.converted.value.toFixed(4)} {result.converted.unit}
                      </span>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Conversion Table */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-amber-500" />
                  Conversion Reference
                </CardTitle>
                <CardDescription>
                  Common Pakistani area unit conversions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 px-3 font-semibold text-slate-700">Unit</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-700">Square Feet</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-700">Square Yards</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-700">Marla</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-700">Kanal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {areaUnits.map((unit) => (
                        <tr key={unit.value} className="border-b border-slate-100">
                          <td className="py-2 px-3 font-medium text-slate-900">{unit.label}</td>
                          <td className="py-2 px-3 text-slate-600">{(unit.multiplier).toFixed(2)}</td>
                          <td className="py-2 px-3 text-slate-600">{(unit.multiplier / 9).toFixed(2)}</td>
                          <td className="py-2 px-3 text-slate-600">{(unit.multiplier / 272.25).toFixed(4)}</td>
                          <td className="py-2 px-3 text-slate-600">{(unit.multiplier / 5445).toFixed(6)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Conversions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5 text-amber-500" />
                  Quick Conversions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { from: '1 Marla', to: '272.25 sq ft' },
                  { from: '1 Kanal', to: '5445 sq ft' },
                  { from: '1 Kanal', to: '20 Marla' },
                  { from: '1 Acre', to: '8 Kanal' },
                  { from: '1 Hectare', to: '2.47 Acres' },
                ].map((conversion, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <span className="text-sm font-medium text-slate-700">{conversion.from}</span>
                    <ArrowRightLeft className="h-4 w-4 text-slate-400" />
                    <span className="text-sm font-bold text-amber-600">{conversion.to}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* History */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5 text-amber-500" />
                    Conversion History
                  </CardTitle>
                  {history.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearHistory}>
                      Clear
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {history.length === 0 ? (
                  <p className="text-sm text-slate-500 text-center py-4">No conversions yet</p>
                ) : (
                  <div className="space-y-2">
                    {history.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => loadFromHistory(item)}
                        className="w-full text-left p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-slate-700">
                            {item.original.value} {item.original.unit}
                          </span>
                          <ArrowRightLeft className="h-3 w-3 text-slate-400" />
                          <span className="text-sm font-bold text-amber-600">
                            {item.converted.value.toFixed(2)} {item.converted.unit}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {item.timestamp.toLocaleTimeString()}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-amber-900 mb-1">Pakistani Area Units</p>
                    <p className="text-sm text-amber-800">
                      Marla and Kanal are traditional units used in Pakistan. 1 Kanal = 20 Marla = 5445 sq ft. These units are commonly used in real estate across Punjab and other provinces.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}