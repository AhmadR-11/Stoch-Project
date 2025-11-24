import React, { useState } from 'react';
import { BarChart3, Calculator } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const MomentsModule = () => {
  // Discrete RV example - number of requests per minute
  const [p, setP] = useState(0.7); // Success probability for Bernoulli
  const [n, setN] = useState(10); // Number of trials for Binomial
  
  // Continuous RV example - response time
  const [lambda, setLambda] = useState(0.01); // Rate for Exponential
  const [mu, setMu] = useState(150); // Mean for Normal
  const [sigma, setSigma] = useState(30); // Std dev for Normal

  // Bernoulli Moments
  const bernoulliMean = p;
  const bernoulliVariance = p * (1 - p);
  const bernoulliStdDev = Math.sqrt(bernoulliVariance);

  // Binomial Moments
  const binomialMean = n * p;
  const binomialVariance = n * p * (1 - p);
  const binomialStdDev = Math.sqrt(binomialVariance);

  // Exponential Moments
  const expMean = 1 / lambda;
  const expVariance = 1 / (lambda * lambda);
  const expStdDev = Math.sqrt(expVariance);

  // Normal Moments (already given)
  const normalMean = mu;
  const normalVariance = sigma * sigma;
  const normalStdDev = sigma;

  // Calculate higher moments for demonstration
  const calculateSkewness = (dist) => {
    // Skewness for different distributions
    const skewness = {
      bernoulli: (1 - 2*p) / Math.sqrt(p * (1-p)),
      binomial: (1 - 2*p) / Math.sqrt(n * p * (1-p)),
      exponential: 2,
      normal: 0
    };
    return skewness[dist] || 0;
  };

  const calculateKurtosis = (dist) => {
    // Excess kurtosis
    const kurtosis = {
      bernoulli: (1 - 6*p*(1-p)) / (p*(1-p)),
      binomial: (1 - 6*p*(1-p)) / (n*p*(1-p)),
      exponential: 6,
      normal: 0
    };
    return kurtosis[dist] || 0;
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Moments and Central Moments of Random Variables" 
        icon={BarChart3}
        description="Calculate statistical measures: mean (1st moment), variance (2nd central moment), standard deviation, skewness, and kurtosis."
      />

      {/* Theory Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-3">📊 Raw Moments</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p className="font-semibold">n-th moment about origin:</p>
            <div className="bg-white p-2 rounded font-mono text-xs">
              E[Xⁿ] = Σ xⁿ P(X=x)  (discrete)
            </div>
            <div className="bg-white p-2 rounded font-mono text-xs">
              E[Xⁿ] = ∫ xⁿ f(x)dx  (continuous)
            </div>
            <ul className="space-y-1 mt-2">
              <li><strong>1st moment:</strong> E[X] = Mean (μ)</li>
              <li><strong>2nd moment:</strong> E[X²]</li>
              <li><strong>3rd moment:</strong> E[X³]</li>
            </ul>
          </div>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <h3 className="text-lg font-bold text-purple-900 mb-3">📐 Central Moments</h3>
          <div className="space-y-2 text-sm text-purple-800">
            <p className="font-semibold">n-th moment about mean:</p>
            <div className="bg-white p-2 rounded font-mono text-xs">
              E[(X-μ)ⁿ]
            </div>
            <ul className="space-y-1 mt-2">
              <li><strong>1st:</strong> E[X-μ] = 0 (always)</li>
              <li><strong>2nd:</strong> E[(X-μ)²] = Variance (σ²)</li>
              <li><strong>3rd:</strong> Related to Skewness</li>
              <li><strong>4th:</strong> Related to Kurtosis</li>
            </ul>
            <div className="bg-white p-2 rounded font-mono text-xs mt-2">
              σ² = E[X²] - (E[X])²
            </div>
          </div>
        </Card>
      </div>

      {/* Mean, Variance, Standard Deviation */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Calculator size={20} className="text-indigo-600" />
          Primary Measures: Mean, Variance, Standard Deviation
        </h3>
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-bold text-blue-900 mb-2">Mean (μ)</h4>
            <p className="text-sm text-blue-800 mb-2">Expected value, average</p>
            <div className="bg-white p-2 rounded text-xs font-mono">
              μ = E[X]
            </div>
            <p className="text-xs text-blue-700 mt-2">Center of mass of distribution</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <h4 className="font-bold text-purple-900 mb-2">Variance (σ²)</h4>
            <p className="text-sm text-purple-800 mb-2">Spread, dispersion</p>
            <div className="bg-white p-2 rounded text-xs font-mono">
              σ² = E[(X-μ)²]
            </div>
            <p className="text-xs text-purple-700 mt-2">Average squared deviation from mean</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h4 className="font-bold text-green-900 mb-2">Std Dev (σ)</h4>
            <p className="text-sm text-green-800 mb-2">Square root of variance</p>
            <div className="bg-white p-2 rounded text-xs font-mono">
              σ = √(σ²)
            </div>
            <p className="text-xs text-green-700 mt-2">Same units as original data</p>
          </div>
        </div>
      </Card>

      {/* Discrete Distributions */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">🎲 Discrete RV Moments</h3>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Bernoulli */}
          <div className="bg-white p-4 rounded-lg border border-blue-300">
            <h4 className="font-semibold text-blue-800 mb-3">Bernoulli (Single Trial)</h4>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Success Probability (p): {p.toFixed(2)}
              </label>
              <input 
                type="range" min="0.1" max="0.9" step="0.05" 
                value={p} 
                onChange={(e) => setP(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Mean (μ):</span>
                <span className="font-bold text-blue-700">{bernoulliMean.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Variance (σ²):</span>
                <span className="font-bold text-purple-700">{bernoulliVariance.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Std Dev (σ):</span>
                <span className="font-bold text-green-700">{bernoulliStdDev.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Skewness:</span>
                <span className="font-bold text-orange-700">{calculateSkewness('bernoulli').toFixed(4)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2 pt-2 border-t">Example: Single request success/failure</p>
          </div>

          {/* Binomial */}
          <div className="bg-white p-4 rounded-lg border border-indigo-300">
            <h4 className="font-semibold text-indigo-800 mb-3">Binomial (n trials)</h4>
            <div className="mb-3 space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trials (n): {n}
                </label>
                <input 
                  type="range" min="5" max="50" step="1" 
                  value={n} 
                  onChange={(e) => setN(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Mean (μ):</span>
                <span className="font-bold text-blue-700">{binomialMean.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Variance (σ²):</span>
                <span className="font-bold text-purple-700">{binomialVariance.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Std Dev (σ):</span>
                <span className="font-bold text-green-700">{binomialStdDev.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Skewness:</span>
                <span className="font-bold text-orange-700">{calculateSkewness('binomial').toFixed(4)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2 pt-2 border-t">Example: Number of successful requests out of {n}</p>
          </div>
        </div>

        <div className="bg-blue-100 p-3 rounded text-sm text-blue-900">
          <strong>Formulas:</strong> Bernoulli: μ=p, σ²=p(1-p) | Binomial: μ=np, σ²=np(1-p)
        </div>
      </Card>

      {/* Continuous Distributions */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-lg font-bold text-purple-900 mb-4">📈 Continuous RV Moments</h3>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Exponential */}
          <div className="bg-white p-4 rounded-lg border border-purple-300">
            <h4 className="font-semibold text-purple-800 mb-3">Exponential Distribution</h4>
            <div className="mb-3">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rate (λ): {lambda.toFixed(3)} req/ms
              </label>
              <input 
                type="range" min="0.001" max="0.05" step="0.001" 
                value={lambda} 
                onChange={(e) => setLambda(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Mean (μ):</span>
                <span className="font-bold text-blue-700">{expMean.toFixed(2)} ms</span>
              </div>
              <div className="flex justify-between">
                <span>Variance (σ²):</span>
                <span className="font-bold text-purple-700">{expVariance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Std Dev (σ):</span>
                <span className="font-bold text-green-700">{expStdDev.toFixed(2)} ms</span>
              </div>
              <div className="flex justify-between">
                <span>Skewness:</span>
                <span className="font-bold text-orange-700">{calculateSkewness('exponential').toFixed(4)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2 pt-2 border-t">Example: Inter-arrival time between requests</p>
          </div>

          {/* Normal */}
          <div className="bg-white p-4 rounded-lg border border-pink-300">
            <h4 className="font-semibold text-pink-800 mb-3">Normal (Gaussian) Distribution</h4>
            <div className="mb-3 space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mean (μ): {mu} ms
                </label>
                <input 
                  type="range" min="50" max="300" step="10" 
                  value={mu} 
                  onChange={(e) => setMu(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Std Dev (σ): {sigma} ms
                </label>
                <input 
                  type="range" min="10" max="100" step="5" 
                  value={sigma} 
                  onChange={(e) => setSigma(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                />
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Mean (μ):</span>
                <span className="font-bold text-blue-700">{normalMean} ms</span>
              </div>
              <div className="flex justify-between">
                <span>Variance (σ²):</span>
                <span className="font-bold text-purple-700">{normalVariance}</span>
              </div>
              <div className="flex justify-between">
                <span>Std Dev (σ):</span>
                <span className="font-bold text-green-700">{normalStdDev} ms</span>
              </div>
              <div className="flex justify-between">
                <span>Skewness:</span>
                <span className="font-bold text-orange-700">{calculateSkewness('normal').toFixed(4)}</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-2 pt-2 border-t">Example: Response time distribution</p>
          </div>
        </div>

        <div className="bg-purple-100 p-3 rounded text-sm text-purple-900">
          <strong>Formulas:</strong> Exponential: μ=1/λ, σ²=1/λ² | Normal: μ and σ are parameters
        </div>
      </Card>

      {/* Higher Moments */}
      <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
        <h3 className="text-lg font-bold text-orange-900 mb-4">🔢 Higher Order Moments</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-orange-800 mb-2">Skewness (3rd moment)</h4>
            <p className="text-sm text-orange-700 mb-2">Measures asymmetry of distribution</p>
            <div className="bg-white p-3 rounded">
              <div className="text-xs font-mono mb-2">Skew = E[(X-μ)³] / σ³</div>
              <ul className="text-xs space-y-1">
                <li>• <strong>Skew = 0:</strong> Symmetric (Normal)</li>
                <li>• <strong>Skew &gt; 0:</strong> Right-tailed (Exponential)</li>
                <li>• <strong>Skew &lt; 0:</strong> Left-tailed</li>
              </ul>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-yellow-800 mb-2">Kurtosis (4th moment)</h4>
            <p className="text-sm text-yellow-700 mb-2">Measures tail heaviness</p>
            <div className="bg-white p-3 rounded">
              <div className="text-xs font-mono mb-2">Kurt = E[(X-μ)⁴] / σ⁴ - 3</div>
              <ul className="text-xs space-y-1">
                <li>• <strong>Kurt = 0:</strong> Normal (mesokurtic)</li>
                <li>• <strong>Kurt &gt; 0:</strong> Heavy tails (leptokurtic)</li>
                <li>• <strong>Kurt &lt; 0:</strong> Light tails (platykurtic)</li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Summary Table */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">📋 Quick Reference: Distribution Moments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Distribution</th>
                <th className="p-3 text-left">Mean (μ)</th>
                <th className="p-3 text-left">Variance (σ²)</th>
                <th className="p-3 text-left">Skewness</th>
                <th className="p-3 text-left">Use Case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-blue-50">
                <td className="p-3 font-semibold">Bernoulli</td>
                <td className="p-3 font-mono text-xs">p</td>
                <td className="p-3 font-mono text-xs">p(1-p)</td>
                <td className="p-3 font-mono text-xs">(1-2p)/√[p(1-p)]</td>
                <td className="p-3 text-xs">Single success/fail</td>
              </tr>
              <tr className="hover:bg-indigo-50">
                <td className="p-3 font-semibold">Binomial</td>
                <td className="p-3 font-mono text-xs">np</td>
                <td className="p-3 font-mono text-xs">np(1-p)</td>
                <td className="p-3 font-mono text-xs">(1-2p)/√[np(1-p)]</td>
                <td className="p-3 text-xs">n successes in trials</td>
              </tr>
              <tr className="hover:bg-purple-50">
                <td className="p-3 font-semibold">Poisson</td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 font-mono text-xs">λ</td>
                <td className="p-3 font-mono text-xs">1/√λ</td>
                <td className="p-3 text-xs">Event counts</td>
              </tr>
              <tr className="hover:bg-pink-50">
                <td className="p-3 font-semibold">Exponential</td>
                <td className="p-3 font-mono text-xs">1/λ</td>
                <td className="p-3 font-mono text-xs">1/λ²</td>
                <td className="p-3 font-mono text-xs">2</td>
                <td className="p-3 text-xs">Inter-arrival time</td>
              </tr>
              <tr className="hover:bg-green-50">
                <td className="p-3 font-semibold">Uniform [a,b]</td>
                <td className="p-3 font-mono text-xs">(a+b)/2</td>
                <td className="p-3 font-mono text-xs">(b-a)²/12</td>
                <td className="p-3 font-mono text-xs">0</td>
                <td className="p-3 text-xs">Equal probability</td>
              </tr>
              <tr className="hover:bg-blue-50">
                <td className="p-3 font-semibold">Normal</td>
                <td className="p-3 font-mono text-xs">μ</td>
                <td className="p-3 font-mono text-xs">σ²</td>
                <td className="p-3 font-mono text-xs">0</td>
                <td className="p-3 text-xs">Response time</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Microservices Application */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-lg font-bold text-cyan-900 mb-3">🎯 Using Moments in Microservices Analysis</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white p-3 rounded">
            <h4 className="font-semibold text-cyan-800 mb-2">Mean (μ)</h4>
            <ul className="text-cyan-700 space-y-1 text-xs">
              <li>• Average response time</li>
              <li>• Expected request count</li>
              <li>• Baseline performance</li>
              <li>• SLA target</li>
            </ul>
          </div>
          <div className="bg-white p-3 rounded">
            <h4 className="font-semibold text-blue-800 mb-2">Variance (σ²)</h4>
            <ul className="text-blue-700 space-y-1 text-xs">
              <li>• Performance consistency</li>
              <li>• System stability</li>
              <li>• Predictability measure</li>
              <li>• Quality metric</li>
            </ul>
          </div>
          <div className="bg-white p-3 rounded">
            <h4 className="font-semibold text-indigo-800 mb-2">Std Dev (σ)</h4>
            <ul className="text-indigo-700 space-y-1 text-xs">
              <li>• Typical deviation</li>
              <li>• Alert thresholds (μ±3σ)</li>
              <li>• Anomaly detection</li>
              <li>• Same units as data</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MomentsModule;
