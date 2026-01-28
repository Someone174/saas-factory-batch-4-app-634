import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  ShieldCheck, 
  Wallet, 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  TrendingUp, 
  FileBarChart,
  Menu,
  X,
  Plane,
  Calculator
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [income, setIncome] = useState(120000);
  const [daysOutsideUS, setDaysOutsideUS] = useState(330);
  
  // FEIE Limit for 2024 is approx $126,500. 
  const FEIE_LIMIT = 126500;
  
  const calculateSavings = () => {
    // Simplified estimation logic for landing page demo purposes
    // Assuming effective tax rate of ~24% for US residents on this income
    const taxableIncome = Math.min(income, FEIE_LIMIT);
    const estimatedTaxWithoutFEIE = taxableIncome * 0.24;
    
    // If qualifying for FEIE (330 days rule)
    const qualifies = daysOutsideUS >= 330;
    const savings = qualifies ? estimatedTaxWithoutFEIE : 0;
    
    return {
      savings: Math.floor(savings),
      qualifies
    };
  };

  const { savings, qualifies } = calculateSavings();

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#111827] font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Font Injection */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Lexend:wght@400;500;600;700&display=swap');
          body { font-family: 'Inter', sans-serif; }
          h1, h2, h3, h4, h5, h6 { font-family: 'Lexend', sans-serif; }
        `}
      </style>

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-[#2563EB] p-2 rounded-lg">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#111827]">NomadTax<span className="text-[#2563EB]">.io</span></span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">How it works</a>
              <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-[#2563EB] transition-colors">Pricing</a>
              <button className="px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg shadow-sm transition-all">
                Get Started
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 p-4">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-base font-medium text-gray-600">Features</a>
              <a href="#how-it-works" className="text-base font-medium text-gray-600">How it works</a>
              <button className="w-full py-3 text-center text-white bg-[#2563EB] rounded-lg">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-3 py-1 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-[#10B981]"></span>
            <span className="text-xs font-medium text-[#2563EB] uppercase tracking-wide">Updated for 2024 Tax Year</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#111827] mb-6 leading-[1.1]">
            Minimize Crypto Tax.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#10B981]">Maximize Freedom.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            Automate your Foreign Earned Income Exclusion (FEIE) calculations. 
            We separate your earned crypto income from capital gains across jurisdictions, ensuring you pay only what you owe.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
            <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
              Start Your Tax Assessment <ArrowRight className="h-4 w-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-[#111827] bg-white border border-gray-200 hover:border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 transition-all">
              View Demo
            </button>
          </div>

          {/* Abstract Dashboard Visual */}
          <div className="relative mx-auto max-w-5xl rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
            <div className="grid grid-cols-12 h-[500px] bg-gray-50">
              {/* Sidebar */}
              <div className="col-span-1 md:col-span-2 bg-white border-r border-gray-200 p-4 flex flex-col items-center md:items-start gap-6">
                <div className="w-8 h-8 rounded bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
                  <Globe className="h-5 w-5" />
                </div>
                <div className="space-y-4 w-full">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`h-2 rounded w-full ${i === 1 ? 'bg-[#2563EB]' : 'bg-gray-100'}`}></div>
                  ))}
                </div>
              </div>
              
              {/* Main Content */}
              <div className="col-span-11 md:col-span-7 p-6 md:p-8 bg-white">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                    <div className="h-8 w-48 bg-gray-900 rounded"></div>
                  </div>
                  <div className="h-10 w-24 bg-[#10B981]/10 text-[#10B981] rounded-lg flex items-center justify-center text-sm font-medium">Eligible</div>
                </div>
                
                {/* Simulated Table */}
                <div className="space-y-4">
                  <div className="flex justify-between text-xs text-gray-400 font-medium uppercase tracking-wider pb-2 border-b border-gray-100">
                    <span>Source</span>
                    <span>Date</span>
                    <span>Type</span>
                    <span>Amount (USD)</span>
                  </div>
                  {[
                    { src: 'Ethereum Wallet', date: 'Oct 24', type: 'Self-Employed', amt: '+$4,200.00' },
                    { src: 'USDC Vault', date: 'Oct 22', type: 'Interest', amt: '+$124.50' },
                    { src: 'Freelance Client', date: 'Oct 15', type: 'Self-Employed', amt: '+$8,500.00' },
                    { src: 'Solana Staking', date: 'Oct 12', type: 'Capital Gain', amt: '+$450.20' },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center py-3 text-sm text-gray-700 border-b border-gray-50 last:border-0">
                      <span className="font-medium text-gray-900 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                        {row.src}
                      </span>
                      <span className="text-gray-500">{row.date}</span>
                      <span className="px-2 py-1 rounded bg-gray-100 text-xs font-medium">{row.type}</span>
                      <span className={`font-mono ${row.type === 'Self-Employed' ? 'text-[#10B981]' : 'text-gray-900'}`}>{row.amt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Panel: Trackers */}
              <div className="hidden md:block col-span-3 bg-gray-50 border-l border-gray-200 p-6">
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Presence Test</h4>
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-3xl font-bold text-[#2563EB]">335</span>
                      <span className="text-xs text-gray-500 mb-1">/ 330 days</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#10B981] h-full rounded-full w-[95%]"></div>
                    </div>
                    <p className="text-xs text-[#10B981] mt-2 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> FEIE Qualified
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Est. Tax Savings</h4>
                  <div className="bg-[#2563EB] p-4 rounded-xl shadow-md text-white">
                    <div className="text-sm opacity-80 mb-1">Total Savings</div>
                    <div className="text-2xl font-bold">$24,350</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px]"></div>
          <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] rounded-full bg-[#10B981]/10 blur-[100px]"></div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Calculate Your FEIE Potential</h2>
            <p className="text-gray-600">See how much US federal tax you could legally eliminate.</p>
          </div>

          <div className="bg-[#F9FAFB] rounded-2xl p-8 border border-gray-200 shadow-sm">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Annual Earned Income (USD)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="50000" 
                      max="300000" 
                      step="5000"
                      value={income}
                      onChange={(e) => setIncome(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                    />
                    <span className="font-mono font-medium min-w-[100px] text-right">${income.toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Days Outside US (Last 365 Days)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="365" 
                      value={daysOutsideUS}
                      onChange={(e) => setDaysOutsideUS(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2563EB]"
                    />
                    <span className="font-mono font-medium min-w-[100px] text-right">{daysOutsideUS} days</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {qualifies ? (
                      <span className="text-[#10B981] flex items-center gap-1"><CheckCircle2 className="h-3 w-3"/> You meet the Physical Presence Test</span>
                    ) : (
                      <span className="text-orange-500">You need 330 days to qualify</span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center items-center bg-white rounded-xl border border-gray-100 p-6 text-center">
                <div className="mb-2 text-gray-500 text-sm font-medium uppercase tracking-wide">Estimated Savings</div>
                <div className={`text-4xl lg:text-5xl font-bold mb-2 ${qualifies ? 'text-[#10B981]' : 'text-gray-300'}`}>
                  ${savings.toLocaleString()}
                </div>
                <p className="text-sm text-gray-400">Federal Income Tax Saved</p>
                <div className="mt-6 pt-6 border-t border-gray-100 w-full">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Taxable Income (After FEIE)</span>
                    <span className="font-mono text-gray-900">${qualifies ? Math.max(0, income - FEIE_LIMIT).toLocaleString() : income.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built for the Global Crypto Economy</h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Traditional tax software fails when you don't have a permanent address. We handle the complexity of multi-jurisdictional residency and decentralized finance.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Calendar className="h-6 w-6 text-[#2563EB]" />}
              title="Residency Tracker"
              desc="Automatically track your days in every country. We monitor the 330-day Physical Presence Test rule in real-time so you never accidentally trigger tax residency."
            />
            <FeatureCard 
              icon={<Wallet className="h-6 w-6 text-[#2563EB]" />}
              title="Earned vs. Capital Gains"
              desc="FEIE only applies to 'earned income'. Our engine intelligently separates your staking rewards and airdrops (income) from trading profits (capital gains)."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6 text-[#2563EB]" />}
              title="Audit-Ready Defense"
              desc="Generate IRS-compliant travel logs and income source reports. Attach blockchain proofs directly to your tax forms for maximum compliance."
            />
            <FeatureCard 
              icon={<FileBarChart className="h-6 w-6 text-[#2563EB]" />}
              title="State Tax Exit"
              desc="Guidance on breaking domicile with sticky US states (CA, NY) to ensure you don't owe state taxes while abroad."
            />
            <FeatureCard 
              icon={<TrendingUp className="h-6 w-6 text-[#2563EB]" />}
              title="Cost Basis Engine"
              desc="Advanced FIFO/LIFO calculations across 50+ exchanges and wallets, adjusted for your specific tax jurisdiction rules."
            />
            <FeatureCard 
              icon={<Plane className="h-6 w-6 text-[#2563EB]" />}
              title="Travel Integration"
              desc="Sync with your flight receipts and Airbnb bookings to automatically populate your travel timeline for the IRS."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[#111827] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stop overpaying on your freedom.</h2>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            Join 10,000+ digital nomads who have saved millions in US federal taxes through proper FEIE compliance.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-[#2563EB] hover:bg-blue-600 text-white font-semibold rounded-xl transition-colors text-lg">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-transparent border border-gray-600 hover:bg-gray-800 text-white font-semibold rounded-xl transition-colors text-lg">
              Talk to a CPA
            </button>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            No credit card required. SOC2 Compliant Security.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#2563EB]">Features</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Integrations</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Pricing</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#2563EB]">FEIE Guide 2024</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Crypto Tax Guide</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Nomad Visa List</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#2563EB]">About</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Careers</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#2563EB]">Privacy</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Terms</a></li>
                <li><a href="#" className="hover:text-[#2563EB]">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Globe className="h-5 w-5 text-[#2563EB]" />
              <span className="font-bold text-gray-900">NomadTax.io</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2024 NomadTax Inc. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-[#2563EB] group-hover:scale-110 transition-all duration-300">
      <div className="group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
    <h3 className="text-lg font-bold text-[#111827] mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm">
      {desc}
    </p>
  </div>
);

export default LandingPage;