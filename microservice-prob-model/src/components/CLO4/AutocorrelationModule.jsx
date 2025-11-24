import React, { useState } from 'react';
import { GitMerge, Activity, Zap } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const AutocorrelationModule = () => {
  const [lag, setLag] = useState(5);
  const [alpha, setAlpha] = useState(0.8);
  const [processTypeAcf, setProcessTypeAcf] = useState('ar1');
  const [muAcf, setMuAcf] = useState(100);
  const [sigmaAcf, setSigmaAcf] = useState(20);

  // Generate autocorrelation function based on process type
  const generateACF = () => {
    const acf = [];
    const maxLag = 30;
    
    for (let tau = 0; tau <= maxLag; tau++) {
      let value;
      if (processTypeAcf === 'ar1') {
        // AR(1): R(τ) = σ² α^|τ|
        value = Math.pow(sigmaAcf, 2) * Math.pow(alpha, Math.abs(tau));
      } else if (processTypeAcf === 'ma1') {
        // MA(1): R(0) = σ², R(1) = ασ², R(τ>1) = 0
        if (tau === 0) value = Math.pow(sigmaAcf, 2);
        else if (tau === 1) value = alpha * Math.pow(sigmaAcf, 2);
        else value = 0;
      } else if (processTypeAcf === 'whitenoise') {
        // White noise: R(τ) = σ² δ(τ)
        value = tau === 0 ? Math.pow(sigmaAcf, 2) : 0;
      } else {
        // Exponential: R(τ) = σ² exp(-β|τ|)
        const beta = 0.1;
        value = Math.pow(sigmaAcf, 2) * Math.exp(-beta * Math.abs(tau));
      }
      acf.push({ lag: tau, value });
    }
    return acf;
  };

  // Generate sample process for demonstration
  const generateSampleProcess = () => {
    const data = [];
    const n = 100;
    let value = muAcf;
    
    for (let t = 0; t < n; t++) {
      if (processTypeAcf === 'ar1') {
        // AR(1): X(t) = α X(t-1) + ε(t)
        const noise = (Math.random() - 0.5) * sigmaAcf;
        value = muAcf + alpha * (value - muAcf) + noise;
      } else if (processTypeAcf === 'whitenoise') {
        // White noise: uncorrelated
        value = muAcf + (Math.random() - 0.5) * 2 * sigmaAcf;
      } else {
        // General case
        const noise = (Math.random() - 0.5) * sigmaAcf;
        value = muAcf + 0.5 * (value - muAcf) + noise;
      }
      data.push({ t, value });
    }
    return data;
  };

  const acfData = generateACF();
  const sampleData = generateSampleProcess();
  const maxAcf = Math.max(...acfData.map(d => d.value));

  // Calculate correlation coefficient
  const calculateCorrelation = (tau) => {
    const r0 = acfData.find(d => d.lag === 0)?.value || 1;
    const rtau = acfData.find(d => d.lag === tau)?.value || 0;
    return rtau / r0;
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Autocorrelation of Random Processes" 
        icon={GitMerge}
        description="Understanding autocorrelation function (ACF), autocovariance, correlation coefficient, and their role in analyzing temporal dependencies in microservice performance metrics."
      />

      {/* Theory Section */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4">📊 Autocorrelation Theory</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-cyan-800 mb-3">Autocorrelation Function (ACF):</h4>
            <div className="bg-cyan-50 p-3 rounded mb-3">
              <div className="font-mono text-sm text-center mb-2">Rₓ(t₁, t₂) = E[X(t₁) X(t₂)]</div>
              <p className="text-xs text-gray-600 text-center">Expected product of process at two times</p>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>For WSS processes:</strong></p>
              <div className="bg-gray-50 p-2 rounded font-mono text-xs mb-2">
                Rₓ(τ) = E[X(t) X(t+τ)]
              </div>
              <p className="text-xs text-gray-600">Depends only on time difference τ = t₂ - t₁</p>
              <div className="mt-3 p-2 bg-blue-50 rounded">
                <p className="text-xs"><strong>Properties:</strong></p>
                <ul className="text-xs space-y-1 mt-1">
                  <li>• Rₓ(0) = E[X²(t)] (mean square value)</li>
                  <li>• Rₓ(τ) = Rₓ(-τ) (even function)</li>
                  <li>• |Rₓ(τ)| ≤ Rₓ(0) (maximum at zero lag)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Autocovariance Function:</h4>
            <div className="bg-purple-50 p-3 rounded mb-3">
              <div className="font-mono text-sm text-center mb-2">Cₓ(τ) = E[(X(t) - μ)(X(t+τ) - μ)]</div>
              <p className="text-xs text-gray-600 text-center">Covariance between process at lag τ</p>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Relationship to ACF:</strong></p>
              <div className="bg-gray-50 p-2 rounded font-mono text-xs mb-2">
                Cₓ(τ) = Rₓ(τ) - μ²
              </div>
              <p className="text-xs text-gray-600">Where μ = E[X(t)] is the mean</p>
              <div className="mt-3 p-2 bg-purple-50 rounded">
                <p className="text-xs"><strong>Special case:</strong></p>
                <div className="font-mono text-xs mt-1">Cₓ(0) = σ² (variance)</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-3">Correlation Coefficient:</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="bg-green-50 p-3 rounded mb-3">
                <div className="font-mono text-sm text-center mb-2">ρₓ(τ) = Cₓ(τ) / σ²</div>
                <p className="text-xs text-gray-600 text-center">Normalized autocorrelation</p>
              </div>
              <div className="text-sm text-gray-700 space-y-1">
                <p>• Range: -1 ≤ ρₓ(τ) ≤ 1</p>
                <p>• ρₓ(0) = 1 (perfect correlation at zero lag)</p>
                <p>• ρₓ(τ) → 0 as τ → ∞ for many processes</p>
              </div>
            </div>
            <div>
              <div className="p-3 bg-blue-50 rounded">
                <p className="text-sm font-semibold text-blue-800 mb-2">Interpretation:</p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• ρ ≈ 1: Strong positive correlation</li>
                  <li>• ρ ≈ 0: Uncorrelated (independent for Gaussian)</li>
                  <li>• ρ ≈ -1: Strong negative correlation</li>
                  <li>• Measures memory in the process</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive Visualization */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">🎨 Interactive ACF Explorer</h3>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Process Type:
            </label>
            <select
              value={processTypeAcf}
              onChange={(e) => setProcessTypeAcf(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="ar1">AR(1) - Autoregressive</option>
              <option value="ma1">MA(1) - Moving Average</option>
              <option value="whitenoise">White Noise</option>
              <option value="exponential">Exponential Decay</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Parameter α: {alpha.toFixed(2)}
            </label>
            <input 
              type="range" min="0" max="0.95" step="0.05" 
              value={alpha} 
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
            <p className="text-xs text-gray-500 mt-1">Controls correlation strength</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Std Dev σ: {sigmaAcf}
            </label>
            <input 
              type="range" min="5" max="50" step="5" 
              value={sigmaAcf} 
              onChange={(e) => setSigmaAcf(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
            />
          </div>
        </div>

        {/* Sample Process */}
        <div className="bg-white p-6 rounded-lg mb-6">
          <h4 className="font-semibold text-gray-800 mb-4">Sample Realization</h4>
          <svg viewBox="0 0 800 200" className="w-full h-48">
            <line x1="50" y1="170" x2="750" y2="170" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="170" x2="50" y2="20" stroke="#333" strokeWidth="2" />
            
            <text x="400" y="195" textAnchor="middle" fontSize="12" fill="#666">Time</text>
            <text x="20" y="100" textAnchor="middle" fontSize="12" fill="#666" transform="rotate(-90 20 100)">X(t)</text>
            
            {/* Grid */}
            {[0, 1, 2, 3].map(i => (
              <line
                key={i}
                x1="50"
                y1={170 - i * 40}
                x2="750"
                y2={170 - i * 40}
                stroke="#e0e0e0"
                strokeWidth="1"
                strokeDasharray="5,5"
              />
            ))}
            
            {/* Plot data */}
            <polyline
              points={sampleData.map((d, i) => {
                const maxVal = Math.max(...sampleData.map(p => p.value));
                const minVal = Math.min(...sampleData.map(p => p.value));
                const x = 50 + (i / sampleData.length) * 700;
                const y = 170 - ((d.value - minVal) / (maxVal - minVal || 1)) * 140;
                return `${x},${y}`;
              }).join(' ')}
              fill="none"
              stroke="#9333ea"
              strokeWidth="2"
            />
          </svg>
          <p className="text-xs text-gray-600 mt-2 text-center">
            Notice the {processTypeAcf === 'whitenoise' ? 'random fluctuations (no correlation)' : 
              processTypeAcf === 'ar1' ? 'smooth transitions (strong correlation)' : 'temporal structure'}
          </p>
        </div>

        {/* ACF Plot */}
        <div className="bg-white p-6 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-4">Autocorrelation Function Rₓ(τ)</h4>
          <svg viewBox="0 0 800 300" className="w-full h-64">
            {/* Axes */}
            <line x1="50" y1="250" x2="750" y2="250" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="250" x2="50" y2="30" stroke="#333" strokeWidth="2" />
            
            <text x="400" y="285" textAnchor="middle" fontSize="14" fill="#666">Lag τ</text>
            <text x="20" y="140" textAnchor="middle" fontSize="14" fill="#666" transform="rotate(-90 20 140)">Rₓ(τ)</text>
            
            {/* Grid */}
            {[0, 1, 2, 3, 4].map(i => (
              <line
                key={i}
                x1="50"
                y1={250 - i * 50}
                x2="750"
                y2={250 - i * 50}
                stroke="#e0e0e0"
                strokeWidth="1"
                strokeDasharray="5,5"
              />
            ))}
            
            {/* Y-axis labels */}
            {[0, 1, 2, 3, 4].map(i => {
              const value = (i * maxAcf / 4).toFixed(0);
              return (
                <text key={i} x="45" y={255 - i * 50} textAnchor="end" fontSize="12" fill="#666">
                  {value}
                </text>
              );
            })}
            
            {/* ACF bars */}
            {acfData.map((d, i) => {
              const x = 50 + (i / acfData.length) * 700;
              const barHeight = (d.value / maxAcf) * 220;
              const barWidth = 700 / acfData.length - 2;
              return (
                <rect
                  key={i}
                  x={x}
                  y={250 - barHeight}
                  width={barWidth}
                  height={barHeight}
                  fill={i === lag ? '#ef4444' : '#3b82f6'}
                  opacity={i === lag ? 1 : 0.7}
                />
              );
            })}
          </svg>
          
          {/* Lag selector */}
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Examine Lag τ = {lag}
            </label>
            <input 
              type="range" min="0" max="30" step="1" 
              value={lag} 
              onChange={(e) => setLag(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="p-3 bg-blue-50 rounded">
                <div className="text-xs text-gray-600">Autocorrelation:</div>
                <div className="text-xl font-bold text-blue-700">
                  {acfData.find(d => d.lag === lag)?.value.toFixed(2)}
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded">
                <div className="text-xs text-gray-600">Correlation Coeff:</div>
                <div className="text-xl font-bold text-purple-700">
                  {calculateCorrelation(lag).toFixed(3)}
                </div>
              </div>
              <div className="p-3 bg-green-50 rounded">
                <div className="text-xs text-gray-600">Interpretation:</div>
                <div className="text-sm font-bold text-green-700">
                  {Math.abs(calculateCorrelation(lag)) > 0.7 ? 'Strong' : 
                   Math.abs(calculateCorrelation(lag)) > 0.3 ? 'Moderate' : 'Weak'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Common ACF Patterns */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4">📈 Common ACF Patterns</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">1. White Noise:</h4>
            <div className="bg-blue-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">Rₓ(τ) = σ² δ(τ)</div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• ACF is zero for all τ ≠ 0</p>
              <p>• Samples are uncorrelated</p>
              <p>• Example: Measurement noise in sensors</p>
              <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                <strong>Microservice:</strong> Independent random errors in consecutive requests
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">2. Exponential Decay:</h4>
            <div className="bg-purple-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">Rₓ(τ) = σ² e^(-β|τ|)</div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• ACF decreases exponentially</p>
              <p>• Short-term correlation</p>
              <p>• Example: AR(1) process</p>
              <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                <strong>Microservice:</strong> Response time influenced by recent load
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-orange-800 mb-3">3. Periodic/Cyclic:</h4>
            <div className="bg-orange-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">Rₓ(τ) = σ² cos(ω₀τ)</div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• ACF oscillates periodically</p>
              <p>• Indicates periodic component</p>
              <p>• Example: Daily/weekly patterns</p>
              <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                <strong>Microservice:</strong> Traffic patterns with daily cycle
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-3">4. Random Walk:</h4>
            <div className="bg-green-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">Rₓ(τ) = σ² (T - |τ|)</div>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• ACF decreases linearly</p>
              <p>• Non-stationary process</p>
              <p>• Example: Cumulative sum</p>
              <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                <strong>Microservice:</strong> Growing queue length over time
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Practical Applications */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4 flex items-center gap-2">
          <Activity size={24} />
          Practical Applications in Microservices
        </h3>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">1. Capacity Planning:</h4>
            <p className="text-sm text-gray-700 mb-3">
              Use ACF to understand how long high-load periods persist:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 bg-blue-50 rounded">
                <strong>High correlation (ρ &gt; 0.7):</strong>
                <p className="text-xs text-gray-600 mt-1">
                  Load persists → Need burst capacity, auto-scaling
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded">
                <strong>Low correlation (ρ &lt; 0.3):</strong>
                <p className="text-xs text-gray-600 mt-1">
                  Load changes quickly → Static capacity may suffice
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">2. Anomaly Detection:</h4>
            <p className="text-sm text-gray-700 mb-3">
              Sudden changes in ACF pattern indicate system state change:
            </p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Normal: Stable ACF pattern</li>
              <li>• Anomaly: ACF shape changes → Investigate root cause</li>
              <li>• Example: Loss of correlation may indicate service degradation</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-3">3. Prediction & Forecasting:</h4>
            <p className="text-sm text-gray-700 mb-3">
              ACF structure determines predictability:
            </p>
            <div className="bg-green-50 p-3 rounded">
              <div className="font-mono text-sm mb-2">
                Predicted value: X̂(t+1) = μ + ρ₁(X(t) - μ)
              </div>
              <p className="text-xs text-gray-600">
                Where ρ₁ is correlation coefficient at lag 1
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-orange-800 mb-3">4. Estimating ACF from Data:</h4>
            <div className="bg-orange-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">R̂ₓ(τ) = (1/N) Σₜ X(t)X(t+τ)</div>
            </div>
            <p className="text-sm text-gray-700">
              <strong>Steps:</strong>
            </p>
            <ol className="text-sm text-gray-700 space-y-1 mt-2 ml-4">
              <li>1. Collect time series data (response times, queue lengths, etc.)</li>
              <li>2. Calculate sample mean μ̂</li>
              <li>3. Compute R̂ₓ(τ) for different lags τ</li>
              <li>4. Normalize to get correlation coefficient ρ̂ₓ(τ)</li>
              <li>5. Plot ACF to identify patterns</li>
            </ol>
          </div>
        </div>
      </Card>

      {/* Summary */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Zap size={20} />
          Key Takeaways
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>ACF Rₓ(τ):</strong> Measures correlation between process values at different times</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>WSS processes:</strong> ACF depends only on time difference τ, not absolute time</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>Correlation coefficient:</strong> Normalized measure, range [-1, 1]</span>
            </li>
          </ul>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>ACF patterns:</strong> Reveal process structure (white noise, AR, MA, etc.)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Applications:</strong> Prediction, capacity planning, anomaly detection</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Estimation:</strong> Can be computed from observed time series data</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default AutocorrelationModule;
