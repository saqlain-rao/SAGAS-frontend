'use client';

import { useState } from 'react';
import { Calculator, DollarSign, Percent, Calendar, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function MortgageCalculatorPage() {
  const [propertyPrice, setPropertyPrice] = useState(25000000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(13.5);
  const [loanTenureYears, setLoanTenureYears] = useState(20);

  const downPayment = (propertyPrice * downPaymentPercent) / 100;
  const loanAmount = propertyPrice - downPayment;
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = loanTenureYears * 12;

  const monthlyPayment =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
      : loanAmount / totalMonths;

  const totalPayment = monthlyPayment * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            Financial Planning Tool
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mt-3">Home Mortgage Calculator</h1>
          <p className="text-slate-400 mt-2">Calculate your monthly home loan installments and interest in Pakistan</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-300">Property Price (PKR)</span>
                <span className="text-emerald-400">PKR {propertyPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={5000000}
                max={200000000}
                step={1000000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-300">Down Payment ({downPaymentPercent}%)</span>
                <span className="text-emerald-400">PKR {Math.round(downPayment).toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-300">Interest / Kibor Rate (%)</span>
                <span className="text-emerald-400">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={0.5}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="text-slate-300">Loan Tenure ({loanTenureYears} Years)</span>
                <span className="text-emerald-400">{loanTenureYears} Years ({totalMonths} Months)</span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={1}
                value={loanTenureYears}
                onChange={(e) => setLoanTenureYears(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-gradient-to-b from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Estimated Monthly Installment</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
                PKR {Math.round(monthlyPayment).toLocaleString()}
                <span className="text-xs font-normal text-slate-400 block">/ month</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm border-t border-slate-800 pt-6">
              <div className="flex justify-between">
                <span className="text-slate-400">Loan Amount</span>
                <span className="font-bold text-white">PKR {Math.round(loanAmount).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Down Payment</span>
                <span className="font-bold text-white">PKR {Math.round(downPayment).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Interest Payable</span>
                <span className="font-bold text-amber-400">PKR {Math.round(totalInterest).toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800 font-bold text-base">
                <span className="text-slate-200">Total Loan Cost</span>
                <span className="text-emerald-400">PKR {Math.round(totalPayment).toLocaleString()}</span>
              </div>
            </div>

            <Button onClick={() => alert('Financial advisory request sent!')} className="w-full bg-emerald-600 hover:bg-emerald-500 font-bold py-3.5 rounded-2xl shadow-lg">
              Apply For Financing Consultation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
