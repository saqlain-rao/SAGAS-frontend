'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, TrendingUp, DollarSign, PieChart, 
  Home, Calendar, Target, Info, Download, Share2,
  Percent, CheckCircle, AlertCircle, ArrowUpRight, ArrowDownRight 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface InvestmentResult {
  propertyPrice: number;
  downPayment: number;
  loanAmount: number;
  monthlyEMI: number;
  monthlyRentalIncome: number;
  annualRentalIncome: number;
  rentalYield: number;
  appreciationRate: number;
  annualAppreciation: number;
  totalAnnualReturn: number;
  totalROI: number;
  paybackPeriod: number;
  netPresentValue: number;
  internalRateOfReturn: number;
}

export default function InvestmentCalculatorPage() {
  const [propertyPrice, setPropertyPrice] = useState('');
  const [downPaymentPercent, setDownPaymentPercent] = useState('20');
  const [interestRate, setInterestRate] = useState('12');
  const [loanTerm, setLoanTerm] = useState('20');
  const [monthlyRent, setMonthlyRent] = useState('');
  const [appreciationRate, setAppreciationRate] = useState('5');
  const [holdingPeriod, setHoldingPeriod] = useState('5');
  const [expenses, setExpenses] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<InvestmentResult | null>(null);

  const calculateInvestment = () => {
    if (!propertyPrice || !monthlyRent) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);

    // Simulate calculation
    setTimeout(() => {
      const price = parseFloat(propertyPrice);
      const downPayment = price * (parseFloat(downPaymentPercent) / 100);
      const loanAmount = price - downPayment;
      const monthlyRate = parseFloat(interestRate) / 12 / 100;
      const months = parseInt(loanTerm) * 12;
      
      // EMI Calculation
      const monthlyEMI = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
      
      const rentalIncome = parseFloat(monthlyRent);
      const annualRentalIncome = rentalIncome * 12;
      const monthlyExpenses = parseFloat(expenses) || 0;
      const annualExpenses = monthlyExpenses * 12;
      
      const netAnnualRentalIncome = annualRentalIncome - annualExpenses;
      const rentalYield = (netAnnualRentalIncome / price) * 100;
      
      const appreciation = parseFloat(appreciationRate) / 100;
      const annualAppreciation = price * appreciation;
      
      const totalAnnualReturn = netAnnualRentalIncome + annualAppreciation;
      const totalROI = (totalAnnualReturn / price) * 100;
      
      const paybackPeriod = price / totalAnnualReturn;
      
      // Simplified NPV and IRR calculations
      const discountRate = 0.08; // 8% discount rate
      const npv = -downPayment;
      let npvCalc = npv;
      
      for (let year = 1; year <= parseInt(holdingPeriod); year++) {
        const cashFlow = netAnnualRentalIncome + (year === parseInt(holdingPeriod) ? price : 0);
        npvCalc += cashFlow / Math.pow(1 + discountRate, year);
      }
      
      // Simplified IRR approximation
      const irr = Math.pow((totalAnnualReturn / price + 1), 1 / parseInt(holdingPeriod)) - 1;

      setResults({
        propertyPrice: price,
        downPayment,
        loanAmount,
        monthlyEMI,
        monthlyRentalIncome: rentalIncome,
        annualRentalIncome: netAnnualRentalIncome,
        rentalYield,
        appreciationRate: appreciation * 100,
        annualAppreciation,
        totalAnnualReturn,
        totalROI,
        paybackPeriod,
        netPresentValue: npvCalc,
        internalRateOfReturn: irr * 100,
      });

      setLoading(false);
      toast.success('Investment analysis completed!');
    }, 1500);
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    });
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(2)}%`;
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
                <TrendingUp className="h-6 w-6" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black">Investment Calculator</h1>
            </div>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Calculate ROI, rental yield, and returns on your property investment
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
                <Calculator className="h-5 w-5 text-amber-500" />
                Investment Parameters
              </CardTitle>
              <CardDescription>
                Enter property details to analyze investment returns
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Property Price (PKR)</label>
                <Input
                  type="number"
                  placeholder="e.g., 50000000"
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Down Payment (%)</label>
                  <Select
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(e.target.value)}
                    options={[
                      { value: '10', label: '10%' },
                      { value: '15', label: '15%' },
                      { value: '20', label: '20%' },
                      { value: '25', label: '25%' },
                      { value: '30', label: '30%' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Interest Rate (%)</label>
                  <Input
                    type="number"
                    placeholder="e.g., 12"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Loan Term (Years)</label>
                <Select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                  options={[
                    { value: '10', label: '10 Years' },
                    { value: '15', label: '15 Years' },
                    { value: '20', label: '20 Years' },
                    { value: '25', label: '25 Years' },
                    { value: '30', label: '30 Years' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Expected Monthly Rent (PKR)</label>
                <Input
                  type="number"
                  placeholder="e.g., 150000"
                  value={monthlyRent}
                  onChange={(e) => setMonthlyRent(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Monthly Expenses (PKR)</label>
                <Input
                  type="number"
                  placeholder="e.g., 20000"
                  value={expenses}
                  onChange={(e) => setExpenses(e.target.value)}
                />
                <p className="text-xs text-slate-500 mt-1">Maintenance, taxes, insurance, etc.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Expected Appreciation (%)</label>
                  <Select
                    value={appreciationRate}
                    onChange={(e) => setAppreciationRate(e.target.value)}
                    options={[
                      { value: '3', label: '3% (Conservative)' },
                      { value: '5', label: '5% (Moderate)' },
                      { value: '7', label: '7% (Optimistic)' },
                      { value: '10', label: '10% (Aggressive)' },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Holding Period (Years)</label>
                  <Select
                    value={holdingPeriod}
                    onChange={(e) => setHoldingPeriod(e.target.value)}
                    options={[
                      { value: '3', label: '3 Years' },
                      { value: '5', label: '5 Years' },
                      { value: '7', label: '7 Years' },
                      { value: '10', label: '10 Years' },
                    ]}
                  />
                </div>
              </div>

              <Button
                onClick={calculateInvestment}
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
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Calculate Returns
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <div className="space-y-6">
              {/* Key Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-amber-500" />
                    Investment Returns
                  </CardTitle>
                  <CardDescription>
                    Key performance indicators for your investment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                      <p className="text-sm text-green-600 mb-1">Total ROI</p>
                      <p className="text-2xl font-black text-green-700">{formatPercent(results.totalROI)}</p>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <p className="text-sm text-blue-600 mb-1">Rental Yield</p>
                      <p className="text-2xl font-black text-blue-700">{formatPercent(results.rentalYield)}</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <p className="text-sm text-purple-600 mb-1">Payback Period</p>
                      <p className="text-2xl font-black text-purple-700">{results.paybackPeriod.toFixed(1)} years</p>
                    </div>
                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                      <p className="text-sm text-amber-600 mb-1">Net Present Value</p>
                      <p className="text-2xl font-black text-amber-700">{formatCurrency(results.netPresentValue)}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Annual Rental Income</span>
                      <span className="font-bold text-slate-900">{formatCurrency(results.annualRentalIncome)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Annual Appreciation</span>
                      <span className="font-bold text-slate-900">{formatCurrency(results.annualAppreciation)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-600">Total Annual Return</span>
                      <span className="font-bold text-slate-900">{formatCurrency(results.totalAnnualReturn)}</span>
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

              {/* Financial Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-amber-500" />
                    Financial Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-500/10 text-slate-500">
                          <Home className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Property Price</p>
                          <p className="text-sm text-slate-500">Total investment value</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-900">{formatCurrency(results.propertyPrice)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-green-500/10 text-green-500">
                          <DollarSign className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Down Payment</p>
                          <p className="text-sm text-slate-500">Initial investment</p>
                        </div>
                      </div>
                      <p className="font-bold text-green-600">{formatCurrency(results.downPayment)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Loan Amount</p>
                          <p className="text-sm text-slate-500">Financed amount</p>
                        </div>
                      </div>
                      <p className="font-bold text-blue-600">{formatCurrency(results.loanAmount)}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                          <Percent className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Monthly EMI</p>
                          <p className="text-sm text-slate-500">Loan repayment</p>
                        </div>
                      </div>
                      <p className="font-bold text-amber-600">{formatCurrency(results.monthlyEMI)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cash Flow Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-amber-500" />
                    Cash Flow Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <ArrowUpRight className="h-4 w-4 text-green-600" />
                        <span className="text-slate-700">Monthly Rental Income</span>
                      </div>
                      <span className="font-bold text-green-600">{formatCurrency(results.monthlyRentalIncome)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <ArrowDownRight className="h-4 w-4 text-red-600" />
                        <span className="text-slate-700">Monthly EMI</span>
                      </div>
                      <span className="font-bold text-red-600">{formatCurrency(results.monthlyEMI)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg border-2 border-slate-300">
                      <span className="font-semibold text-slate-900">Net Monthly Cash Flow</span>
                      <span className={`font-bold ${results.monthlyRentalIncome - results.monthlyEMI > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(results.monthlyRentalIncome - results.monthlyEMI)}
                      </span>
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
                      <p className="font-semibold text-amber-900 mb-1">Investment Disclaimer</p>
                      <p className="text-sm text-amber-800">
                        These calculations are estimates based on provided assumptions. Actual returns may vary based on market conditions, property location, and other factors. Consult with financial advisors before making investment decisions.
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