import React, { useState } from 'react';
import { Layers, Activity } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const DistributionsModule = () => {
  const [activeType, setActiveType] = useState('discrete');

  // Discrete: Bernoulli
  const [pBern, setPBern] = useState(0.7);
  
  // Discrete: Binomial
  const [nBin, setNBin] = useState(10);
  const [pBin, setPBin] = useState(0.6);
  
  // Discrete: Poisson
  const [lambdaPois, setLambdaPois] = useState(5);
  
  // Continuous: Uniform
  const [aUnif, setAUnif] = useState(0);
  const [bUnif, setBUnif] = useState(10);
  
  // Continuous: Exponential
  const [lambdaExp, setLambdaExp] = useState(0.01);
  
  // Continuous: Gaussian
  const [muNorm, setMuNorm] = useState(100);
  const [sigmaNorm, setSigmaNorm] = useState(20);

  // Interactive calculator values
  const [calcBinK, setCalcBinK] = useState(5);
  const [calcPoisK, setCalcPoisK] = useState(3);
  const [calcUnifX, setCalcUnifX] = useState(5);
  const [calcExpX, setCalcExpX] = useState(100);
  const [calcNormX, setCalcNormX] = useState(100);

  // Helper functions
  const factorial = (n) => {
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  const binomialCoeff = (n, k) => {
    return factorial(n) / (factorial(k) * factorial(n - k));
  };

  // PMFs
  const bernoulliPMF = (k) => {
    if (k === 1) return pBern;
    return (1 - pBern);
  };

  const binomialPMF = (k) => {
    return binomialCoeff(nBin, k) * Math.pow(pBin, k) * Math.pow(1 - pBin, nBin - k);
  };

  const poissonPMF = (k) => {
    return (Math.pow(lambdaPois, k) * Math.exp(-lambdaPois)) / factorial(k);
  };

  // CDFs for discrete
  const binomialCDF = (k) => {
    let sum = 0;
    for (let i = 0; i <= k; i++) {
      sum += binomialPMF(i);
    }
    return sum;
  };

  const poissonCDF = (k) => {
    let sum = 0;
    for (let i = 0; i <= k; i++) {
      sum += poissonPMF(i);
    }
    return sum;
  };

  // PDFs
  const uniformPDF = (x) => {
    if (x < aUnif || x > bUnif) return 0;
    return 1 / (bUnif - aUnif);
  };

  const exponentialPDF = (x) => {
    if (x < 0) return 0;
    return lambdaExp * Math.exp(-lambdaExp * x);
  };

  const normalPDF = (x) => {
    const coefficient = 1 / (sigmaNorm * Math.sqrt(2 * Math.PI));
    const exponent = -Math.pow(x - muNorm, 2) / (2 * Math.pow(sigmaNorm, 2));
    return coefficient * Math.exp(exponent);
  };

  // CDFs
  const uniformCDF = (x) => {
    if (x < aUnif) return 0;
    if (x > bUnif) return 1;
    return (x - aUnif) / (bUnif - aUnif);
  };

  const exponentialCDF = (x) => {
    if (x < 0) return 0;
    return 1 - Math.exp(-lambdaExp * x);
  };

  const normalCDF = (x) => {
    const z = (x - muNorm) / sigmaNorm;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Distribution Functions: PMF, PDF, and CDF" 
        icon={Layers}
        description="Comprehensive coverage of discrete and continuous distributions with interactive calculators for probability mass, density, and cumulative distribution functions."
      />

      {/* Toggle between Discrete and Continuous */}
      <div className="flex justify-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 inline-flex">
          <button
            onClick={() => setActiveType('discrete')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeType === 'discrete' 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Discrete Distributions
          </button>
          <button
            onClick={() => setActiveType('continuous')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              activeType === 'continuous' 
                ? 'bg-purple-600 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Continuous Distributions
          </button>
        </div>
      </div>

      {/* Discrete Distributions */}
      {activeType === 'discrete' && (
        <div className="space-y-6">
          {/* Bernoulli Trials */}
          <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
            <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Activity size={24} />
              Bernoulli Trials & Distribution
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Theory:</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Single trial with two outcomes: Success (1) or Failure (0). Foundation for Binomial distribution.
                </p>
                <div className="bg-white p-3 rounded mb-3">
                  <div className="font-mono text-xs mb-2">PMF: P(X=k) = p^k (1-p)^(1-k)</div>
                  <div className="font-mono text-xs">where k ∈ {'{0, 1}'}</div>
                </div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Success Probability (p): {pBern.toFixed(2)}
                </label>
                <input 
                  type="range" min="0.1" max="0.9" step="0.05" 
                  value={pBern} 
                  onChange={(e) => setPBern(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">Probabilities:</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                    <span className="text-sm">P(X = 1) [Success]:</span>
                    <span className="text-2xl font-bold text-green-700">{(bernoulliPMF(1) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded">
                    <span className="text-sm">P(X = 0) [Failure]:</span>
                    <span className="text-2xl font-bold text-red-700">{(bernoulliPMF(0) * 100).toFixed(1)}%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: Single API request success (1) or failure (0)
                </p>
              </div>
            </div>
          </Card>

          {/* Binomial */}
          <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
            <h3 className="text-xl font-bold text-indigo-900 mb-4">Binomial Distribution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-indigo-800 mb-2">Theory:</h4>
                <p className="text-sm text-indigo-700 mb-3">
                  Sum of n independent Bernoulli trials. Counts number of successes in fixed trials.
                </p>
                <div className="bg-white p-3 rounded mb-3">
                  <div className="font-mono text-xs">PMF: P(X=k) = C(n,k) p^k (1-p)^(n-k)</div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of trials (n): {nBin}
                    </label>
                    <input 
                      type="range" min="5" max="30" step="1" 
                      value={nBin} 
                      onChange={(e) => setNBin(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Success probability (p): {pBin.toFixed(2)}
                    </label>
                    <input 
                      type="range" min="0.1" max="0.9" step="0.05" 
                      value={pBin} 
                      onChange={(e) => setPBin(parseFloat(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">PMF Values:</h4>
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {Array.from({ length: Math.min(nBin + 1, 15) }, (_, k) => (
                    <div key={k} className="flex items-center gap-2">
                      <span className="text-xs font-mono w-12">k={k}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-5">
                        <div 
                          className="bg-indigo-600 h-5 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${binomialPMF(k) * 100 / Math.max(...Array.from({ length: nBin + 1 }, (_, i) => binomialPMF(i)))}%` }}
                        >
                          <span className="text-xs text-white font-semibold">{(binomialPMF(k) * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: Number of successful requests out of {nBin} total
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-indigo-200">
              <h4 className="font-semibold text-indigo-800 mb-3">📊 Interactive Calculator</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculate for k = {calcBinK}
                  </label>
                  <input 
                    type="range" min="0" max={nBin} step="1" 
                    value={calcBinK} 
                    onChange={(e) => setCalcBinK(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-indigo-50 rounded">
                    <span className="text-sm">PMF P(X = {calcBinK}):</span>
                    <span className="font-bold text-indigo-700">{(binomialPMF(calcBinK) * 100).toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-blue-50 rounded">
                    <span className="text-sm">CDF P(X ≤ {calcBinK}):</span>
                    <span className="font-bold text-blue-700">{(binomialCDF(calcBinK) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Poisson */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <h3 className="text-xl font-bold text-purple-900 mb-4">Poisson Distribution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-purple-800 mb-2">Theory:</h4>
                <p className="text-sm text-purple-700 mb-3">
                  Models count of events occurring in fixed interval. Limit of Binomial as n→∞, p→0.
                </p>
                <div className="bg-white p-3 rounded mb-3">
                  <div className="font-mono text-xs">PMF: P(X=k) = (λ^k e^(-λ)) / k!</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rate parameter (λ): {lambdaPois}
                  </label>
                  <input 
                    type="range" min="1" max="15" step="0.5" 
                    value={lambdaPois} 
                    onChange={(e) => setLambdaPois(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                  <p className="text-xs text-gray-500 mt-1">Average events per interval (mean = variance = λ)</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">PMF Values:</h4>
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {Array.from({ length: Math.min(20, Math.ceil(lambdaPois * 3)) }, (_, k) => (
                    <div key={k} className="flex items-center gap-2">
                      <span className="text-xs font-mono w-12">k={k}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-5">
                        <div 
                          className="bg-purple-600 h-5 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${poissonPMF(k) * 100 / Math.max(...Array.from({ length: 20 }, (_, i) => poissonPMF(i)))}%` }}
                        >
                          {poissonPMF(k) > 0.01 && (
                            <span className="text-xs text-white font-semibold">{(poissonPMF(k) * 100).toFixed(1)}%</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: Number of API requests arriving per minute
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-3">📊 Interactive Calculator</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculate for k = {calcPoisK}
                  </label>
                  <input 
                    type="range" min="0" max="20" step="1" 
                    value={calcPoisK} 
                    onChange={(e) => setCalcPoisK(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-purple-50 rounded">
                    <span className="text-sm">PMF P(X = {calcPoisK}):</span>
                    <span className="font-bold text-purple-700">{(poissonPMF(calcPoisK) * 100).toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-pink-50 rounded">
                    <span className="text-sm">CDF P(X ≤ {calcPoisK}):</span>
                    <span className="font-bold text-pink-700">{(poissonCDF(calcPoisK) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Continuous Distributions */}
      {activeType === 'continuous' && (
        <div className="space-y-6">
          {/* Uniform */}
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <h3 className="text-xl font-bold text-green-900 mb-4">Uniform Distribution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-green-800 mb-2">Theory:</h4>
                <p className="text-sm text-green-700 mb-3">
                  Equal probability for all values in interval [a, b]. Constant density.
                </p>
                <div className="bg-white p-3 rounded mb-3 space-y-1">
                  <div className="font-mono text-xs">PDF: f(x) = 1/(b-a) for a ≤ x ≤ b</div>
                  <div className="font-mono text-xs">CDF: F(x) = (x-a)/(b-a)</div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lower bound (a): {aUnif}
                    </label>
                    <input 
                      type="range" min="0" max="50" step="5" 
                      value={aUnif} 
                      onChange={(e) => setAUnif(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upper bound (b): {bUnif}
                    </label>
                    <input 
                      type="range" min={aUnif + 5} max="100" step="5" 
                      value={bUnif} 
                      onChange={(e) => setBUnif(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">Properties:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-blue-50 rounded">
                    <span>Mean (μ):</span>
                    <span className="font-bold text-blue-700">{((aUnif + bUnif) / 2).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-purple-50 rounded">
                    <span>Variance (σ²):</span>
                    <span className="font-bold text-purple-700">{(Math.pow(bUnif - aUnif, 2) / 12).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-green-50 rounded">
                    <span>PDF value:</span>
                    <span className="font-bold text-green-700">{uniformPDF((aUnif + bUnif) / 2).toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-orange-50 rounded">
                    <span>CDF at midpoint:</span>
                    <span className="font-bold text-orange-700">{(uniformCDF((aUnif + bUnif) / 2) * 100).toFixed(1)}%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: Load balancer selecting random server from pool
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">📊 Interactive Calculator</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculate for x = {calcUnifX}
                  </label>
                  <input 
                    type="range" min={aUnif} max={bUnif} step="0.5" 
                    value={calcUnifX} 
                    onChange={(e) => setCalcUnifX(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-green-50 rounded">
                    <span className="text-sm">PDF f({calcUnifX}):</span>
                    <span className="font-bold text-green-700">{uniformPDF(calcUnifX).toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-emerald-50 rounded">
                    <span className="text-sm">CDF P(X ≤ {calcUnifX}):</span>
                    <span className="font-bold text-emerald-700">{(uniformCDF(calcUnifX) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Exponential */}
          <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
            <h3 className="text-xl font-bold text-orange-900 mb-4">Exponential Distribution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-orange-800 mb-2">Theory:</h4>
                <p className="text-sm text-orange-700 mb-3">
                  Models time between events in Poisson process. Memoryless property.
                </p>
                <div className="bg-white p-3 rounded mb-3 space-y-1">
                  <div className="font-mono text-xs">PDF: f(x) = λe^(-λx) for x ≥ 0</div>
                  <div className="font-mono text-xs">CDF: F(x) = 1 - e^(-λx)</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rate (λ): {lambdaExp.toFixed(3)} req/ms
                  </label>
                  <input 
                    type="range" min="0.001" max="0.05" step="0.001" 
                    value={lambdaExp} 
                    onChange={(e) => setLambdaExp(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                  <p className="text-xs text-gray-500 mt-1">Mean = 1/λ = {(1/lambdaExp).toFixed(2)} ms</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">Probabilities:</h4>
                <div className="space-y-2 text-sm">
                  {[10, 50, 100, 200, 500].map(x => (
                    <div key={x} className="flex items-center gap-2">
                      <span className="text-xs w-16">P(X≤{x}):</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-6">
                        <div 
                          className="bg-orange-600 h-6 rounded-full flex items-center justify-end pr-2"
                          style={{ width: `${exponentialCDF(x) * 100}%` }}
                        >
                          <span className="text-xs text-white font-semibold">{(exponentialCDF(x) * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: Time between consecutive API requests
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-3">📊 Interactive Calculator</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculate for x = {calcExpX} ms
                  </label>
                  <input 
                    type="range" min="0" max="500" step="10" 
                    value={calcExpX} 
                    onChange={(e) => setCalcExpX(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-orange-50 rounded">
                    <span className="text-sm">PDF f({calcExpX}):</span>
                    <span className="font-bold text-orange-700">{exponentialPDF(calcExpX).toFixed(6)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-red-50 rounded">
                    <span className="text-sm">CDF P(X ≤ {calcExpX}):</span>
                    <span className="font-bold text-red-700">{(exponentialCDF(calcExpX) * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Gaussian/Normal */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Gaussian (Normal) Distribution</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Theory:</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Bell-shaped, symmetric. Central Limit Theorem: sum of RVs → Normal.
                </p>
                <div className="bg-white p-3 rounded mb-3 space-y-1">
                  <div className="font-mono text-xs">PDF: f(x) = (1/(σ√2π))e^(-(x-μ)²/2σ²)</div>
                  <div className="font-mono text-xs">CDF: Φ((x-μ)/σ)</div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mean (μ): {muNorm} ms
                    </label>
                    <input 
                      type="range" min="50" max="200" step="10" 
                      value={muNorm} 
                      onChange={(e) => setMuNorm(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Std Dev (σ): {sigmaNorm} ms
                    </label>
                    <input 
                      type="range" min="5" max="50" step="5" 
                      value={sigmaNorm} 
                      onChange={(e) => setSigmaNorm(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                    />
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded">
                <h4 className="font-semibold text-gray-800 mb-3">Key Percentiles:</h4>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-blue-50 rounded">
                    <div className="flex justify-between mb-1">
                      <span>P(X ≤ μ):</span>
                      <span className="font-bold text-blue-700">50%</span>
                    </div>
                    <div className="text-xs text-gray-600">Median = Mean</div>
                  </div>
                  <div className="p-2 bg-purple-50 rounded">
                    <div className="flex justify-between mb-1">
                      <span>P(μ-σ ≤ X ≤ μ+σ):</span>
                      <span className="font-bold text-purple-700">68%</span>
                    </div>
                    <div className="text-xs text-gray-600">[{muNorm - sigmaNorm}, {muNorm + sigmaNorm}] ms</div>
                  </div>
                  <div className="p-2 bg-indigo-50 rounded">
                    <div className="flex justify-between mb-1">
                      <span>P(μ-2σ ≤ X ≤ μ+2σ):</span>
                      <span className="font-bold text-indigo-700">95%</span>
                    </div>
                    <div className="text-xs text-gray-600">[{muNorm - 2*sigmaNorm}, {muNorm + 2*sigmaNorm}] ms</div>
                  </div>
                  <div className="p-2 bg-green-50 rounded">
                    <div className="flex justify-between mb-1">
                      <span>PDF at μ:</span>
                      <span className="font-bold text-green-700">{normalPDF(muNorm).toFixed(4)}</span>
                    </div>
                    <div className="text-xs text-gray-600">Density at mean</div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 pt-3 border-t">
                  Example: API response time distribution
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border-2 border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-3">📊 Interactive Calculator</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Calculate for x = {calcNormX} ms
                  </label>
                  <input 
                    type="range" min={muNorm - 3*sigmaNorm} max={muNorm + 3*sigmaNorm} step="5" 
                    value={calcNormX} 
                    onChange={(e) => setCalcNormX(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-blue-50 rounded">
                    <span className="text-sm">PDF f({calcNormX}):</span>
                    <span className="font-bold text-blue-700">{normalPDF(calcNormX).toFixed(6)}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-purple-50 rounded">
                    <span className="text-sm">CDF P(X ≤ {calcNormX}):</span>
                    <span className="font-bold text-purple-700">{(normalCDF(calcNormX) * 100).toFixed(2)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-indigo-50 rounded">
                    <span className="text-sm">Z-score:</span>
                    <span className="font-bold text-indigo-700">{((calcNormX - muNorm) / sigmaNorm).toFixed(3)}</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Summary Comparison */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Distribution Comparison Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Distribution</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Parameters</th>
                <th className="p-3 text-left">Mean</th>
                <th className="p-3 text-left">Variance</th>
                <th className="p-3 text-left">Microservice Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-blue-50">
                <td className="p-3 font-semibold">Bernoulli</td>
                <td className="p-3"><span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Discrete</span></td>
                <td className="p-3 font-mono text-xs">p</td>
                <td className="p-3 font-mono text-xs">p</td>
                <td className="p-3 font-mono text-xs">p(1-p)</td>
                <td className="p-3 text-xs">Single request success/fail</td>
              </tr>
              <tr className="hover:bg-indigo-50">
                <td className="p-3 font-semibold">Binomial</td>
                <td className="p-3"><span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Discrete</span></td>
                <td className="p-3 font-mono text-xs">n, p</td>
                <td className="p-3 font-mono text-xs">np</td>
                <td className="p-3 font-mono text-xs">np(1-p)</td>
                <td className="p-3 text-xs">Success count in n trials</td>
              </tr>
              <tr className="hover:bg-purple-50">
                <td className="p-3 font-semibold">Poisson</td>
                <td className="p-3"><span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Discrete</span></td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 text-xs">Event arrivals per interval</td>
              </tr>
              <tr className="hover:bg-green-50">
                <td className="p-3 font-semibold">Uniform</td>
                <td className="p-3"><span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Continuous</span></td>
                <td className="p-3 font-mono text-xs">a, b</td>
                <td className="p-3 font-mono text-xs">(a+b)/2</td>
                <td className="p-3 font-mono text-xs">(b-a)²/12</td>
                <td className="p-3 text-xs">Random server selection</td>
              </tr>
              <tr className="hover:bg-orange-50">
                <td className="p-3 font-semibold">Exponential</td>
                <td className="p-3"><span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Continuous</span></td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 font-mono text-xs">1/λ</td>
                <td className="p-3 font-mono text-xs">1/λ²</td>
                <td className="p-3 text-xs">Inter-arrival times</td>
              </tr>
              <tr className="hover:bg-blue-50">
                <td className="p-3 font-semibold">Normal</td>
                <td className="p-3"><span className="px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs">Continuous</span></td>
                <td className="p-3 font-mono text-xs">μ, σ</td>
                <td className="p-3 font-mono text-xs">μ</td>
                <td className="p-3 font-mono text-xs">σ²</td>
                <td className="p-3 text-xs">Response times</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default DistributionsModule;
