import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ProbabilityModule = () => {
  // Scenario: 3 Regions (US, EU, ASIA). What is prob that a failed request came from ASIA?
  const [trafficUS, setTrafficUS] = useState(50); // %
  const [trafficEU, setTrafficEU] = useState(30); // %
  const [trafficAsia, setTrafficAsia] = useState(20); // %
  
  const [failRateUS, setFailRateUS] = useState(1); // %
  const [failRateEU, setFailRateEU] = useState(2); // %
  const [failRateAsia, setFailRateAsia] = useState(5); // %

  // Derived
  const pUS = trafficUS / 100;
  const pEU = trafficEU / 100;
  const pAsia = trafficAsia / 100;
  
  const pFailGivenUS = failRateUS / 100;
  const pFailGivenEU = failRateEU / 100;
  const pFailGivenAsia = failRateAsia / 100;

  // Law of Total Probability
  const pTotalFail = (pUS * pFailGivenUS) + (pEU * pFailGivenEU) + (pAsia * pFailGivenAsia);

  // Bayes Theorem: P(Asia | Fail)
  const pAsiaGivenFail = (pAsia * pFailGivenAsia) / pTotalFail;

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Probability Laws: Error Analysis" 
        icon={AlertTriangle}
        description="Apply Conditional Probability and Bayes' Theorem. Given that a request failed, which region is the likely culprit?"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-bold text-gray-800 mb-4">Traffic Distribution (Priors)</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">US</span>
                <input type="range" className="flex-1 accent-blue-500" value={trafficUS} onChange={e => setTrafficUS(Number(e.target.value))} />
                <span className="w-12 text-right">{trafficUS}%</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">EU</span>
                <input type="range" className="flex-1 accent-indigo-500" value={trafficEU} onChange={e => setTrafficEU(Number(e.target.value))} />
                <span className="w-12 text-right">{trafficEU}%</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">Asia</span>
                <input type="range" className="flex-1 accent-purple-500" value={trafficAsia} onChange={e => setTrafficAsia(Number(e.target.value))} />
                <span className="w-12 text-right">{trafficAsia}%</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-right">Note: Ideally sums to 100% for strict model</p>
          </Card>

          <Card>
            <h3 className="font-bold text-gray-800 mb-4">Failure Rates (Conditionals)</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">US Err</span>
                <input type="range" max="20" className="flex-1 accent-red-300" value={failRateUS} onChange={e => setFailRateUS(Number(e.target.value))} />
                <span className="w-12 text-right text-red-600">{failRateUS}%</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">EU Err</span>
                <input type="range" max="20" className="flex-1 accent-red-400" value={failRateEU} onChange={e => setFailRateEU(Number(e.target.value))} />
                <span className="w-12 text-right text-red-600">{failRateEU}%</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-16 font-mono text-sm">Asia Err</span>
                <input type="range" max="20" className="flex-1 accent-red-500" value={failRateAsia} onChange={e => setFailRateAsia(Number(e.target.value))} />
                <span className="w-12 text-right text-red-600">{failRateAsia}%</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Results */}
        <div className="space-y-6">
          <Card className="bg-gray-900 text-white">
            <h3 className="text-lg font-bold mb-6 border-b border-gray-700 pb-2">Analysis Results</h3>
            
            <div className="mb-6">
              <p className="text-gray-400 text-sm mb-1">Total System Failure Rate</p>
              <div className="text-3xl font-mono font-bold text-red-400">
                {(pTotalFail * 100).toFixed(4)}%
              </div>
              <p className="text-xs text-gray-500 mt-1">Calculated using Law of Total Probability</p>
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">Likelihood of Origin Given Failure</p>
              
              {/* Simple Bar Chart for Bayes Result */}
              <div className="space-y-3">
                {[
                  { label: 'US', prob: (pUS * pFailGivenUS) / pTotalFail, color: 'bg-blue-500' },
                  { label: 'EU', prob: (pEU * pFailGivenEU) / pTotalFail, color: 'bg-indigo-500' },
                  { label: 'Asia', prob: pAsiaGivenFail, color: 'bg-purple-500' }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{item.label}</span>
                      <span>{(item.prob * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className={`${item.color} h-2 rounded-full transition-all duration-500`} 
                        style={{ width: `${item.prob * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">
                "If an alert fires (Failure), there is a <strong>{(pAsiaGivenFail * 100).toFixed(1)}%</strong> chance it originated in Asia, despite Asia having the lowest traffic."
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProbabilityModule;
