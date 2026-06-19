import React, { useState } from 'react';
import { IndianRupee, Percent, CalendarRange, Calculator, ArrowRight, ShieldCheck } from 'lucide-react';

export default function MortgageCalculator() {
  const [propertyPrice, setPropertyPrice] = useState<number>(15000000); // 1.5 Crores
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(8.6); // standard home loan rate in India
  const [loanTenure, setLoanTenure] = useState<number>(15);

  // Calculations
  const downPayment = (propertyPrice * downPaymentPercent) / 100;
  const principal = propertyPrice - downPayment;
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = loanTenure * 12;

  // EMI Formula: [P x r x (1+r)^n] / [(1+r)^n - 1]
  let emi = 0;
  if (monthlyRate > 0) {
    emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
          (Math.pow(1 + monthlyRate, totalMonths) - 1);
  } else {
    emi = principal / totalMonths;
  }

  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - principal;

  // Custom currency formatter
  const formatIndianCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} Lakh`;
    }
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const principalRatio = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;
  const interestRatio = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden">
      <div className="bg-[#0A2342] px-6 py-6 text-white text-center sm:text-left relative">
        <div className="absolute right-6 top-6 opacity-10">
          <Calculator className="w-24 h-24 text-white" />
        </div>
        <span className="inline-block px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#D4AF37] font-mono text-xs rounded-full font-bold mb-2">
          Interactive Finance Planner
        </span>
        <h3 className="font-serif text-2xl font-bold tracking-tight">Property Loan EMI Calculator</h3>
        <p className="text-gray-300 text-xs mt-1">Estimate your monthly installments instantly and plan your dream investment in Hisar.</p>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Sliders */}
        <div className="lg:col-span-7 space-y-6">
          {/* Property Price */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                <span className="p-1 rounded bg-[#0A2342]/5 text-[#0A2342]"><IndianRupee className="w-4 h-4" /></span>
                Property Value
              </label>
              <span className="text-base font-bold text-[#0A2342] bg-[#0A2342]/5 px-3 py-1 rounded-lg">
                {formatIndianCurrency(propertyPrice)}
              </span>
            </div>
            <input
              type="range"
              min="2000000" // 20 Lakhs
              max="100000000" // 10 Crores
              step="500000"
              value={propertyPrice}
              onChange={(e) => setPropertyPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
              <span>₹20 Lakh</span>
              <span>₹50 Lakh</span>
              <span>₹2 Cr</span>
              <span>₹5 Cr</span>
              <span>₹10 Crore</span>
            </div>
          </div>

          {/* Down Payment % */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                <span className="p-1 rounded bg-[#0A2342]/5 text-[#0A2342]"><Percent className="w-4 h-4" /></span>
                Down Payment ({downPaymentPercent}%)
              </label>
              <span className="text-base font-bold text-gray-800">
                {formatIndianCurrency(downPayment)}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
              <span>10% Minimum</span>
              <span>30% Recommended</span>
              <span>90% Maximum</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                <span className="p-1 rounded bg-[#0A2342]/5 text-[#0A2342]"><Percent className="w-4 h-4" /></span>
                Annual Interest Rate (p.a.)
              </label>
              <span className="text-base font-bold text-gray-800 bg-amber-50 text-amber-800 px-3 py-1 rounded-lg border border-amber-100">
                {interestRate}%
              </span>
            </div>
            <input
              type="range"
              min="6.5"
              max="15.0"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
              <span>6.5% Premium rate</span>
              <span>9.5% Avg Market</span>
              <span>15.0% Max</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5">
                <span className="p-1 rounded bg-[#0A2342]/5 text-[#0A2342]"><CalendarRange className="w-4 h-4" /></span>
                Loan Duration / Tenure
              </label>
              <span className="text-base font-bold text-gray-800">
                {loanTenure} Years ({totalMonths} months)
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={loanTenure}
              onChange={(e) => setLoanTenure(Number(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-1">
              <span>5 Years</span>
              <span>15 Years Optimal</span>
              <span>30 Years Maximum</span>
            </div>
          </div>
        </div>

        {/* Right Side Visual Calculations */}
        <div className="lg:col-span-5 bg-[#F5F5F5] rounded-xl p-5 sm:p-6 flex flex-col justify-between border border-gray-200/60 font-sans">
          
          <div className="space-y-4">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-wider block">Estimated Monthly Outlay</span>
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight">{formatIndianCurrency(emi)}</div>
              <p className="text-[11px] text-gray-500 mt-0.5">Equated Monthly Installment (EMI) to be paid to bank partners.</p>
            </div>

            <hr className="border-gray-200" />

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Principal Loan Amount</span>
                <span className="font-semibold text-[#0A2342]">{formatIndianCurrency(principal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Down Payment Paid</span>
                <span className="font-semibold text-gray-700">{formatIndianCurrency(downPayment)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Interest Payable</span>
                <span className="font-semibold text-amber-700">{formatIndianCurrency(totalInterest)}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-dashed border-gray-200 pt-2.5">
                <span className="text-[#0A2342]">Total Repayment (P + I)</span>
                <span className="text-[#0A2342]">{formatIndianCurrency(totalPayment)}</span>
              </div>
            </div>

            {/* Micro simple representation graph */}
            <div className="mt-4 pt-1">
              <div className="flex justify-between text-[11px] text-gray-500 mb-1.5 font-mono">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#0A2342] inline-block" />Principal: {principalRatio.toFixed(0)}%</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] inline-block" />Interest: {interestRatio.toFixed(0)}%</span>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden flex bg-gray-200">
                <div style={{ width: `${principalRatio}%` }} className="bg-[#0A2342] transition-all duration-300" />
                <div style={{ width: `${interestRatio}%` }} className="bg-[#D4AF37] transition-all duration-300" />
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 bg-white rounded-lg border border-gray-200/70 flex gap-2.5 items-start">
            <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <div className="text-xs text-gray-600">
              <strong className="text-slate-800">Lamba Partners Advantage:</strong> We help secure the lowest ROI and zero processing fees deals through leading banks directly.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
