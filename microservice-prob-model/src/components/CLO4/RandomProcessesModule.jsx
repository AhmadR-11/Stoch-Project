import React, { useState } from 'react';
import { Waves, Activity, TrendingUp } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const RandomProcessesModule = () => {
  const [selectedExample, setSelectedExample] = useState('requests');
  const [time, setTime] = useState(10);

  // Example: API Request arrivals (Poisson process)
  const generateRequestData = () => {
    const data = [];
    const lambda = 2; // average 2 requests per second
    let count = 0;
    for (let t = 0; t <= time; t += 0.1) {
      // Simulate cumulative requests
      count += Math.random() < lambda * 0.1 ? 1 : 0;
      data.push({ t: t.toFixed(1), value: count });
    }
    return data;
  };

  // Example: Response time process
  const generateResponseTimeData = () => {
    const data = [];
    const mean = 100; // mean response time
    const variance = 400; // variance
    for (let t = 0; t <= time; t += 0.5) {
      // Random walk with drift
      const noise = (Math.random() - 0.5) * Math.sqrt(variance);
      const value = mean + noise + Math.sin(t / 2) * 10; // with periodic component
      data.push({ t: t.toFixed(1), value: Math.max(0, value) });
    }
    return data;
  };

  const processData = selectedExample === 'requests' 
    ? generateRequestData() 
    : generateResponseTimeData();

  const maxValue = Math.max(...processData.map(d => d.value));
  const minValue = Math.min(...processData.map(d => d.value));

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Introduction to Random Processes" 
        icon={Waves}
        description="Understanding stochastic processes, their classification, and applications in microservice systems for modeling time-varying random phenomena."
      />

      {/* Theory Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
          <Activity size={24} />
          What is a Random Process?
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Definition:</h4>
              <p className="text-sm text-gray-700 mb-3">
                A <strong>random process</strong> (or stochastic process) is a collection of random variables 
                indexed by time: <span className="font-mono">X(t)</span> or <span className="font-mono">X[n]</span>
              </p>
              <div className="bg-blue-50 p-3 rounded">
                <div className="font-mono text-sm text-center">{'X(t), t ∈ T'}</div>
                <p className="text-xs text-gray-600 mt-2 text-center">
                  For each time t, X(t) is a random variable
                </p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Key Concepts:</h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Sample Function:</strong> One realization of the process (a single observed path)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>Ensemble:</strong> Collection of all possible sample functions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span><strong>State Space:</strong> Set of all possible values X(t) can take</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Classification:</h4>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded">
                  <div className="font-semibold text-green-800 mb-1">Discrete-Time, Discrete-State:</div>
                  <p className="text-xs text-gray-600">Example: Number of requests in queue at each second</p>
                </div>
                <div className="p-3 bg-blue-50 rounded">
                  <div className="font-semibold text-blue-800 mb-1">Discrete-Time, Continuous-State:</div>
                  <p className="text-xs text-gray-600">Example: CPU usage sampled every minute</p>
                </div>
                <div className="p-3 bg-purple-50 rounded">
                  <div className="font-semibold text-purple-800 mb-1">Continuous-Time, Discrete-State:</div>
                  <p className="text-xs text-gray-600">Example: Server state (UP/DOWN) over time</p>
                </div>
                <div className="p-3 bg-orange-50 rounded">
                  <div className="font-semibold text-orange-800 mb-1">Continuous-Time, Continuous-State:</div>
                  <p className="text-xs text-gray-600">Example: Temperature sensor readings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Interactive Visualization */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">📊 Interactive Process Visualization</h3>
        
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Process Type:
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedExample('requests')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedExample === 'requests'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                Request Arrivals
              </button>
              <button
                onClick={() => setSelectedExample('response')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedExample === 'response'
                    ? 'bg-pink-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                Response Times
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Window: {time} seconds
            </label>
            <input 
              type="range" min="5" max="30" step="5" 
              value={time} 
              onChange={(e) => setTime(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
        </div>

        {/* Time Series Plot */}
        <div className="bg-white p-6 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-4">
            {selectedExample === 'requests' ? 'API Request Count Over Time' : 'Response Time Process'}
          </h4>
          <svg viewBox="0 0 800 300" className="w-full h-64">
            {/* Axes */}
            <line x1="50" y1="250" x2="750" y2="250" stroke="#333" strokeWidth="2" />
            <line x1="50" y1="250" x2="50" y2="30" stroke="#333" strokeWidth="2" />
            
            {/* Axis labels */}
            <text x="400" y="285" textAnchor="middle" fontSize="14" fill="#666">Time (seconds)</text>
            <text x="20" y="140" textAnchor="middle" fontSize="14" fill="#666" transform="rotate(-90 20 140)">
              {selectedExample === 'requests' ? 'Request Count' : 'Response Time (ms)'}
            </text>
            
            {/* Grid lines */}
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
              const value = (minValue + (maxValue - minValue) * i / 4).toFixed(0);
              return (
                <text key={i} x="45" y={255 - i * 50} textAnchor="end" fontSize="12" fill="#666">
                  {value}
                </text>
              );
            })}
            
            {/* Plot data */}
            <polyline
              points={processData.map((d, i) => {
                const x = 50 + (i / processData.length) * 700;
                const y = 250 - ((d.value - minValue) / (maxValue - minValue || 1)) * 220;
                return `${x},${y}`;
              }).join(' ')}
              fill="none"
              stroke={selectedExample === 'requests' ? '#9333ea' : '#ec4899'}
              strokeWidth="2"
            />
            
            {/* Data points */}
            {processData.filter((_, i) => i % 5 === 0).map((d, i) => {
              const actualIndex = i * 5;
              const x = 50 + (actualIndex / processData.length) * 700;
              const y = 250 - ((d.value - minValue) / (maxValue - minValue || 1)) * 220;
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={selectedExample === 'requests' ? '#9333ea' : '#ec4899'}
                />
              );
            })}
          </svg>
          <p className="text-xs text-gray-600 mt-4 text-center">
            {selectedExample === 'requests' 
              ? '📈 Counting process: X(t) = number of requests by time t (non-decreasing)' 
              : '📊 Continuous state process: X(t) = response time at time t (fluctuating)'}
          </p>
        </div>
      </Card>

      {/* Stationarity */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4">🔄 Stationarity</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-3">Strict-Sense Stationary (SSS):</h4>
            <p className="text-sm text-gray-700 mb-3">
              Statistical properties are <strong>invariant</strong> to time shifts.
            </p>
            <div className="bg-green-50 p-3 rounded mb-3">
              <div className="font-mono text-sm">P(X(t₁), X(t₂), ...) = P(X(t₁+τ), X(t₂+τ), ...)</div>
            </div>
            <p className="text-xs text-gray-600">
              For all times t₁, t₂, ... and all shifts τ
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Wide-Sense Stationary (WSS):</h4>
            <p className="text-sm text-gray-700 mb-3">
              Weaker condition - only first two moments are time-invariant.
            </p>
            <div className="bg-blue-50 p-3 rounded space-y-2">
              <div className="font-mono text-sm">1. E[X(t)] = μ (constant)</div>
              <div className="font-mono text-sm">2. R(t₁, t₂) = R(t₂ - t₁)</div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Mean is constant, autocorrelation depends only on time difference
            </p>
          </div>
        </div>

        <div className="mt-6 bg-white p-4 rounded-lg">
          <h4 className="font-semibold text-purple-800 mb-3">Ergodicity:</h4>
          <p className="text-sm text-gray-700 mb-3">
            A stationary process is <strong>ergodic</strong> if time averages equal ensemble averages.
          </p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="p-3 bg-purple-50 rounded">
              <div className="font-semibold text-purple-800 mb-2">Time Average:</div>
              <div className="font-mono text-xs mb-2">{'⟨X⟩ = lim(T→∞) (1/T) ∫₀ᵀ X(t)dt'}</div>
              <p className="text-xs text-gray-600">Average along one sample path</p>
            </div>
            <div className="p-3 bg-orange-50 rounded">
              <div className="font-semibold text-orange-800 mb-2">Ensemble Average:</div>
              <div className="font-mono text-xs mb-2">{'E[X(t)] = ∫ x f(x,t)dx'}</div>
              <p className="text-xs text-gray-600">Average across all realizations at fixed time</p>
            </div>
          </div>
          <div className="mt-3 p-3 bg-yellow-50 rounded">
            <p className="text-sm text-gray-700">
              <strong>Practical Implication:</strong> Can estimate process statistics from a single long observation 
              instead of multiple experiments. Critical for microservice monitoring!
            </p>
          </div>
        </div>
      </Card>

      {/* Microservice Examples */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">🎯 Microservice Applications</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="text-blue-600" size={20} />
              <h4 className="font-semibold text-blue-800">Request Arrival Process</h4>
            </div>
            <p className="text-sm text-gray-700 mb-2">
              <strong>Type:</strong> Poisson process
            </p>
            <p className="text-xs text-gray-600">
              Models: Incoming HTTP requests, message queue arrivals, database queries
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="text-green-600" size={20} />
              <h4 className="font-semibold text-green-800">Queue Length Process</h4>
            </div>
            <p className="text-sm text-gray-700 mb-2">
              <strong>Type:</strong> Birth-death process
            </p>
            <p className="text-xs text-gray-600">
              Models: Task queue size, connection pool usage, pending transactions
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Waves className="text-purple-600" size={20} />
              <h4 className="font-semibold text-purple-800">Performance Metrics</h4>
            </div>
            <p className="text-sm text-gray-700 mb-2">
              <strong>Type:</strong> WSS process
            </p>
            <p className="text-xs text-gray-600">
              Models: CPU usage, memory consumption, response times, throughput
            </p>
          </div>
        </div>
      </Card>

      {/* Key Takeaways */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Key Takeaways</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Random processes model time-varying stochastic phenomena</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Classification by time (discrete/continuous) and state (discrete/continuous)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span>Stationarity simplifies analysis - properties don't change over time</span>
            </li>
          </ul>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>WSS requires constant mean and time-difference autocorrelation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Ergodicity allows estimation from single long observation</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span>Essential for microservice monitoring, capacity planning, SLA analysis</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default RandomProcessesModule;
