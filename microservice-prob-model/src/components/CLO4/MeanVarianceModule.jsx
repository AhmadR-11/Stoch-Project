import React, { useState } from 'react';
import { BarChart3, TrendingUp, Calculator } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const MeanVarianceModule = () => {
  const [processType, setProcessType] = useState('stationary');
  const [meanValue, setMeanValue] = useState(100);
  const [variance, setVariance] = useState(25);
  const [timePoints, setTimePoints] = useState(50);
  const [numRealizations, setNumRealizations] = useState(5);

  // Generate sample paths for visualization
  const generateSamplePaths = () => {
    const paths = [];
    for (let r = 0; r < numRealizations; r++) {
      const path = [];
      let value = meanValue;
      
      for (let t = 0; t < timePoints; t++) {
        if (processType === 'stationary') {
          // WSS process: constant mean, add noise
          const noise = (Math.random() - 0.5) * 2 * Math.sqrt(variance);
          value = meanValue + noise;
        } else if (processType === 'trend') {
          // Non-stationary: increasing trend
          const trend = t * 0.5;
          const noise = (Math.random() - 0.5) * 2 * Math.sqrt(variance);
          value = meanValue + trend + noise;
        } else {
          // Random walk
          const noise = (Math.random() - 0.5) * 2 * Math.sqrt(variance);
          value = value + noise;
        }
        
        path.push({ t, value: Math.max(0, value) });
      }
      paths.push(path);
    }
    return paths;
  };

  const samplePaths = generateSamplePaths();

  // Calculate ensemble mean at each time point
  const ensembleMean = [];
  const ensembleVariance = [];
  for (let t = 0; t < timePoints; t++) {
    const values = samplePaths.map(path => path[t].value);
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
    ensembleMean.push({ t, value: mean });
    ensembleVariance.push({ t, value: variance });
  }

  const maxValue = Math.max(...samplePaths.flatMap(p => p.map(d => d.value)));
  const minValue = Math.min(...samplePaths.flatMap(p => p.map(d => d.value)));

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Mean and Variance of Random Processes" 
        icon={BarChart3}
        description="Understanding first and second-order statistics of stochastic processes: ensemble mean, time-varying variance, and their interpretation in microservice performance analysis."
      />

      {/* Theory Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">📐 Statistical Moments of Random Processes</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Mean Function (Expected Value):</h4>
            <div className="bg-blue-50 p-3 rounded mb-3">
              <div className="font-mono text-center mb-2">μₓ(t) = E[X(t)]</div>
              <p className="text-xs text-gray-600 text-center">Expected value at time t</p>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Interpretation:</strong> Average value across all possible realizations at time t</p>
              <p><strong>Calculation:</strong></p>
              <div className="bg-gray-50 p-2 rounded font-mono text-xs">
                μₓ(t) = ∫ x fₓ(x;t) dx
              </div>
              <p className="text-xs text-gray-600 mt-2">
                For discrete: μₓ(t) = Σ xᵢ P(X(t) = xᵢ)
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Variance Function:</h4>
            <div className="bg-purple-50 p-3 rounded mb-3">
              <div className="font-mono text-center mb-2">σₓ²(t) = E[(X(t) - μₓ(t))²]</div>
              <p className="text-xs text-gray-600 text-center">Spread around mean at time t</p>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Alternative form:</strong></p>
              <div className="bg-gray-50 p-2 rounded font-mono text-xs mb-2">
                σₓ²(t) = E[X²(t)] - μₓ²(t)
              </div>
              <p><strong>Standard Deviation:</strong></p>
              <div className="bg-gray-50 p-2 rounded font-mono text-xs">
                σₓ(t) = √(σₓ²(t))
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded-lg">
          <h4 className="font-semibold text-green-800 mb-3">For Wide-Sense Stationary (WSS) Processes:</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 bg-green-50 rounded">
              <div className="font-mono text-sm mb-2">μₓ(t) = μₓ = constant</div>
              <p className="text-xs text-gray-600">Mean does not depend on time</p>
            </div>
            <div className="p-3 bg-blue-50 rounded">
              <div className="font-mono text-sm mb-2">σₓ²(t) = σₓ² = constant</div>
              <p className="text-xs text-gray-600">Variance does not depend on time</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive Visualization */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">📊 Interactive Process Simulation</h3>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Process Type:
            </label>
            <select
              value={processType}
              onChange={(e) => setProcessType(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="stationary">Stationary (WSS)</option>
              <option value="trend">Non-Stationary (Trend)</option>
              <option value="randomwalk">Random Walk</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Base Mean: {meanValue}
            </label>
            <input 
              type="range" min="50" max="200" step="10" 
              value={meanValue} 
              onChange={(e) => setMeanValue(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Variance: {variance}
            </label>
            <input 
              type="range" min="10" max="100" step="5" 
              value={variance} 
              onChange={(e) => setVariance(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Realizations: {numRealizations}
            </label>
            <input 
              type="range" min="1" max="10" step="1" 
              value={numRealizations} 
              onChange={(e) => setNumRealizations(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Points: {timePoints}
            </label>
            <input 
              type="range" min="20" max="100" step="10" 
              value={timePoints} 
              onChange={(e) => setTimePoints(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
            />
          </div>
        </div>

        {/* Multiple Realizations Plot */}
        <div className="bg-white p-6 rounded-lg mb-6">
          <h4 className="font-semibold text-gray-800 mb-4">Sample Paths (Realizations)</h4>
          <svg viewBox="0 0 800 300" className="w-full h-64">
            {/* Axes */}
            <line x1="50" y1="250" x2="750" y2="250" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="250" x2="50" y2="30" stroke="#333" strokeWidth="2" />
            
            <text x="400" y="285" textAnchor="middle" fontSize="14" fill="#666">Time</text>
            <text x="20" y="140" textAnchor="middle" fontSize="14" fill="#666" transform="rotate(-90 20 140)">X(t)</text>
            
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
            
            {/* Plot each realization */}
            {samplePaths.map((path, idx) => (
              <polyline
                key={idx}
                points={path.map((d, i) => {
                  const x = 50 + (i / timePoints) * 700;
                  const y = 250 - ((d.value - minValue) / (maxValue - minValue || 1)) * 220;
                  return `${x},${y}`;
                }).join(' ')}
                fill="none"
                stroke={`hsl(${idx * 360 / numRealizations}, 70%, 50%)`}
                strokeWidth="1.5"
                opacity="0.6"
              />
            ))}
            
            {/* Ensemble mean */}
            <polyline
              points={ensembleMean.map((d, i) => {
                const x = 50 + (i / timePoints) * 700;
                const y = 250 - ((d.value - minValue) / (maxValue - minValue || 1)) * 220;
                return `${x},${y}`;
              }).join(' ')}
              fill="none"
              stroke="#000"
              strokeWidth="3"
              strokeDasharray="5,5"
            />
          </svg>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-gradient-to-r from-red-500 via-green-500 to-blue-500"></div>
              <span>Sample Paths</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-1 bg-black" style={{ borderTop: '2px dashed black' }}></div>
              <span>Ensemble Mean μₓ(t)</span>
            </div>
          </div>
        </div>

        {/* Mean and Variance over time */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Ensemble Mean Function μₓ(t)</h4>
            <svg viewBox="0 0 400 200" className="w-full h-48">
              <line x1="30" y1="170" x2="370" y2="170" stroke="#333" strokeWidth="2" />
              <line x1="30" y1="170" x2="30" y2="20" stroke="#333" strokeWidth="2" />
              
              <text x="200" y="195" textAnchor="middle" fontSize="12" fill="#666">Time</text>
              <text x="15" y="100" textAnchor="middle" fontSize="12" fill="#666" transform="rotate(-90 15 100)">μₓ(t)</text>
              
              <polyline
                points={ensembleMean.map((d, i) => {
                  const x = 30 + (i / timePoints) * 340;
                  const y = 170 - ((d.value - minValue) / (maxValue - minValue || 1)) * 140;
                  return `${x},${y}`;
                }).join(' ')}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
              />
            </svg>
            <p className="text-xs text-gray-600 mt-2 text-center">
              {processType === 'stationary' ? '✓ Constant (WSS)' : '⚠ Time-varying (Non-stationary)'}
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Ensemble Variance σₓ²(t)</h4>
            <svg viewBox="0 0 400 200" className="w-full h-48">
              <line x1="30" y1="170" x2="370" y2="170" stroke="#333" strokeWidth="2" />
              <line x1="30" y1="170" x2="30" y2="20" stroke="#333" strokeWidth="2" />
              
              <text x="200" y="195" textAnchor="middle" fontSize="12" fill="#666">Time</text>
              <text x="15" y="100" textAnchor="middle" fontSize="12" fill="#666" transform="rotate(-90 15 100)">σₓ²(t)</text>
              
              <polyline
                points={ensembleVariance.map((d, i) => {
                  const maxVar = Math.max(...ensembleVariance.map(v => v.value));
                  const x = 30 + (i / timePoints) * 340;
                  const y = 170 - (d.value / (maxVar || 1)) * 140;
                  return `${x},${y}`;
                }).join(' ')}
                fill="none"
                stroke="#a855f7"
                strokeWidth="2"
              />
            </svg>
            <p className="text-xs text-gray-600 mt-2 text-center">
              {processType === 'stationary' ? '✓ Constant (WSS)' : processType === 'randomwalk' ? '⚠ Growing' : '⚠ Variable'}
            </p>
          </div>
        </div>
      </Card>

      {/* Practical Calculations */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <Calculator size={24} />
          Practical Calculations for Microservices
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-3">Example 1: Response Time Analysis</h4>
            <p className="text-sm text-gray-700 mb-3">
              Given response times follow Normal distribution with time-varying mean:
            </p>
            <div className="bg-green-50 p-3 rounded space-y-2 mb-3">
              <div className="font-mono text-sm">X(t) ~ N(μ(t), σ²)</div>
              <div className="font-mono text-sm">μ(t) = 100 + 20sin(2πt/24)</div>
              <div className="font-mono text-sm">σ² = 400</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="p-2 bg-blue-50 rounded">
                <strong>Mean at peak (t=6hr):</strong> μ(6) = 120 ms
              </div>
              <div className="p-2 bg-purple-50 rounded">
                <strong>Std Dev:</strong> σ = 20 ms
              </div>
              <div className="p-2 bg-orange-50 rounded">
                <strong>95% interval:</strong> [80, 160] ms at peak
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Example 2: Queue Length Process</h4>
            <p className="text-sm text-gray-700 mb-3">
              M/M/1 queue with arrival rate λ and service rate μ:
            </p>
            <div className="bg-blue-50 p-3 rounded space-y-2 mb-3">
              <div className="font-mono text-sm">λ = 8 req/sec, μ = 10 req/sec</div>
              <div className="font-mono text-sm">ρ = λ/μ = 0.8</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="p-2 bg-green-50 rounded">
                <strong>Mean queue length:</strong> E[Q] = ρ²/(1-ρ) = 3.2
              </div>
              <div className="p-2 bg-purple-50 rounded">
                <strong>Variance:</strong> Var[Q] = ρ²(1+ρ-ρ²)/(1-ρ)² = 16
              </div>
              <div className="p-2 bg-orange-50 rounded">
                <strong>Std Dev:</strong> σ = 4 requests
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Microservice Monitoring */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">🎯 Monitoring Strategy</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Estimate Mean μₓ(t)</h4>
            <div className="bg-blue-50 p-3 rounded mb-2 font-mono text-xs">
              μ̂ₓ(t) = (1/N) Σᵢ xᵢ(t)
            </div>
            <p className="text-xs text-gray-600">
              Average N observations at time t. For WSS, can use time average from single realization.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Estimate Variance σₓ²(t)</h4>
            <div className="bg-purple-50 p-3 rounded mb-2 font-mono text-xs">
              σ̂ₓ²(t) = (1/N) Σᵢ (xᵢ(t)-μ̂ₓ(t))²
            </div>
            <p className="text-xs text-gray-600">
              Sample variance at time t. Check if it's constant to verify WSS.
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Detect Non-Stationarity</h4>
            <p className="text-xs text-gray-600 mb-2">
              <strong>Tests:</strong>
            </p>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• Plot μ̂ₓ(t) over time</li>
              <li>• Check for trends</li>
              <li>• Use statistical tests (ADF)</li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
          <h4 className="font-semibold text-yellow-800 mb-2">⚠️ Important Notes:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• If process is non-stationary, predictions become difficult</li>
            <li>• Time-varying mean suggests external factors (traffic patterns, seasonal effects)</li>
            <li>• Growing variance indicates instability - may need auto-scaling</li>
            <li>• For WSS processes, longer observation = better estimates</li>
          </ul>
        </div>
      </Card>

      {/* Summary */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">📝 Summary</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="p-3 bg-blue-50 rounded">
              <strong className="text-blue-800">Mean Function μₓ(t):</strong>
              <p className="text-gray-700 mt-1">Expected value at each time point. Constant for WSS.</p>
            </div>
            <div className="p-3 bg-purple-50 rounded">
              <strong className="text-purple-800">Variance Function σₓ²(t):</strong>
              <p className="text-gray-700 mt-1">Spread around mean. Constant for WSS.</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="p-3 bg-green-50 rounded">
              <strong className="text-green-800">Ensemble Statistics:</strong>
              <p className="text-gray-700 mt-1">Average across multiple realizations at fixed time.</p>
            </div>
            <div className="p-3 bg-orange-50 rounded">
              <strong className="text-orange-800">Applications:</strong>
              <p className="text-gray-700 mt-1">SLA monitoring, capacity planning, anomaly detection.</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MeanVarianceModule;
