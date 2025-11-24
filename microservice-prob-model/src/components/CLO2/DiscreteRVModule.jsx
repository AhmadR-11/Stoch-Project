import React, { useState } from 'react';
import { Hash, TrendingUp } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const DiscreteRVModule = () => {
  // Scenario: Number of concurrent users over time intervals
  const [lambda, setLambda] = useState(5); // Average requests per minute
  const [k, setK] = useState(7); // Number of requests to calculate probability for
  
  // Poisson PMF: P(X = k) = (λ^k * e^(-λ)) / k!
  const factorial = (n) => {
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
  };

  const poissonPMF = (k, lambda) => {
    return (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
  };

  // Calculate CDF (cumulative)
  const poissonCDF = (k, lambda) => {
    let sum = 0;
    for (let i = 0; i <= k; i++) {
      sum += poissonPMF(i, lambda);
    }
    return sum;
  };

  // Generate PMF data for visualization
  const generatePMFData = () => {
    const data = [];
    const range = Math.min(20, lambda * 3);
    for (let i = 0; i <= range; i++) {
      data.push({
        k: i,
        probability: poissonPMF(i, lambda)
      });
    }
    return data;
  };

  const pmfData = generatePMFData();
  const maxProb = Math.max(...pmfData.map(d => d.probability));

  // Example discrete metrics
  const discreteMetrics = [
    { name: 'Concurrent Users', description: 'Number of users online at a given moment', unit: 'users', icon: '👥' },
    { name: 'HTTP Requests', description: 'Count of API calls per time interval', unit: 'requests/min', icon: '📊' },
    { name: 'Error Count', description: 'Number of 5xx errors in a time window', unit: 'errors', icon: '❌' },
    { name: 'Database Queries', description: 'Number of DB operations per transaction', unit: 'queries', icon: '🗄️' },
    { name: 'Active Sessions', description: 'Number of authenticated sessions', unit: 'sessions', icon: '🔐' },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Discrete Random Variables" 
        icon={Hash}
        description="Random variables that take countable values (integers). Examples: request counts, error counts, number of concurrent users."
      />

      {/* Theory Section */}
      <Card className="bg-blue-50 border-blue-200">
        <h3 className="text-lg font-bold text-blue-900 mb-3">📚 Discrete RV Characteristics</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">Definition:</h4>
            <p className="text-blue-700">A random variable X is discrete if it can take only countable values (usually integers). Example: number of requests = {'{0, 1, 2, 3, ...}'}</p>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 mb-2">PMF (Probability Mass Function):</h4>
            <p className="text-blue-700">P(X = k) gives the probability of exactly k occurrences. Sum of all probabilities = 1.</p>
          </div>
        </div>
      </Card>

      {/* Interactive Poisson Distribution Demo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-indigo-600" />
            Poisson Distribution: Request Arrivals
          </h3>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Average Requests per Minute (λ): {lambda}
              </label>
              <input 
                type="range" min="1" max="15" step="0.5" 
                value={lambda} 
                onChange={(e) => setLambda(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <p className="text-xs text-gray-500 mt-1">Models: API requests, user logins, DB queries</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Calculate for k = {k} requests
              </label>
              <input 
                type="range" min="0" max="20" step="1" 
                value={k} 
                onChange={(e) => setK(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-lg space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">P(X = {k}):</span>
              <span className="text-2xl font-bold text-indigo-600">
                {(poissonPMF(k, lambda) * 100).toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">P(X ≤ {k}):</span>
              <span className="text-2xl font-bold text-purple-600">
                {(poissonCDF(k, lambda) * 100).toFixed(2)}%
              </span>
            </div>
            <div className="text-xs text-gray-600 mt-2 pt-2 border-t border-gray-300">
              <strong>Interpretation:</strong> In a 1-minute window with average {lambda} requests,
              there's a {(poissonPMF(k, lambda) * 100).toFixed(1)}% chance of exactly {k} requests.
            </div>
          </div>
        </Card>

        {/* PMF Visualization */}
        <Card className="bg-slate-50">
          <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wider">
            Probability Mass Function (PMF)
          </h3>
          <div className="space-y-1">
            {pmfData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-mono w-8 text-gray-600">{item.k}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-6 overflow-hidden relative">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      item.k === k ? 'bg-indigo-600' : 'bg-indigo-400'
                    }`}
                    style={{ width: `${(item.probability / maxProb) * 100}%` }}
                  ></div>
                  {item.probability > 0.01 && (
                    <span className="absolute inset-0 flex items-center pl-2 text-xs font-semibold text-white">
                      {(item.probability * 100).toFixed(1)}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Bar chart showing probability of each request count
          </p>
        </Card>
      </div>

      {/* Real-world Examples */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          🎯 Discrete RV Examples in Microservices
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {discreteMetrics.map((metric, idx) => (
            <div 
              key={idx}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <h4 className="font-bold text-gray-800 mb-1">{metric.name}</h4>
              <p className="text-xs text-gray-600 mb-2">{metric.description}</p>
              <div className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-mono">
                {metric.unit}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Properties */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-green-50 border-green-200">
          <h4 className="font-bold text-green-900 mb-3">✅ When to Use Discrete RV</h4>
          <ul className="space-y-2 text-sm text-green-800">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Counting occurrences (requests, errors, users)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Integer-valued measurements (queue length, retry count)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Event counts in fixed time windows</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>State transitions (server states: idle, busy, failed)</span>
            </li>
          </ul>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <h4 className="font-bold text-orange-900 mb-3">📊 Common Distributions</h4>
          <ul className="space-y-2 text-sm text-orange-800">
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Poisson</span>
              <span>Request arrivals, error occurrences</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Binomial</span>
              <span>Success/failure in n trials (n API calls)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Geometric</span>
              <span>Number of retries until success</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Uniform</span>
              <span>Equal probability for each integer value</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default DiscreteRVModule;
