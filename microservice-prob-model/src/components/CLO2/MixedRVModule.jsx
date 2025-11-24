import React, { useState } from 'react';
import { GitMerge, Layers } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const MixedRVModule = () => {
  // Scenario: Service Availability - discrete states with continuous downtime durations
  const [uptimeProb, setUptimeProb] = useState(0.95); // 95% uptime
  const [meanDowntime, setMeanDowntime] = useState(30); // minutes
  
  // State probabilities (discrete component)
  const pUp = uptimeProb;
  const pDown = 1 - uptimeProb;
  
  // Downtime duration distribution (continuous component - exponential)
  const lambda = 1 / meanDowntime; // rate parameter
  
  const exponentialPDF = (x, rate) => {
    if (x < 0) return 0;
    return rate * Math.exp(-rate * x);
  };
  
  const exponentialCDF = (x, rate) => {
    if (x < 0) return 0;
    return 1 - Math.exp(-rate * x);
  };

  // Calculate probability of specific downtime scenarios
  const prob30MinDowntime = pDown * exponentialCDF(30, lambda);
  const probExtendedOutage = pDown * (1 - exponentialCDF(60, lambda));

  // Request outcome: Success (continuous response time) or Failure (discrete)
  const [successRate, setSuccessRate] = useState(0.98);
  const [meanSuccessTime, setMeanSuccessTime] = useState(150); // ms

  const mixedExamples = [
    {
      name: 'Service Availability',
      discrete: 'State: UP (1) or DOWN (0)',
      continuous: 'Downtime duration in minutes',
      icon: '🔄',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Request Outcome',
      discrete: 'Status: SUCCESS or FAILURE',
      continuous: 'Response time for successful requests',
      icon: '📡',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Queue System',
      discrete: 'Number of requests in queue',
      continuous: 'Waiting time for each request',
      icon: '⏳',
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Error Events',
      discrete: 'Error occurred: YES (1) or NO (0)',
      continuous: 'Time until error recovery',
      icon: '⚠️',
      color: 'from-red-500 to-pink-500'
    },
    {
      name: 'Load Balancer',
      discrete: 'Active server selected (1-N)',
      continuous: 'Processing time on that server',
      icon: '⚖️',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Cache Hit/Miss',
      discrete: 'Cache: HIT (1) or MISS (0)',
      continuous: 'Retrieval time (fast for hit, slow for miss)',
      icon: '💨',
      color: 'from-indigo-500 to-blue-500'
    }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Mixed Random Variables" 
        icon={GitMerge}
        description="Random variables combining both discrete and continuous components. Common in real systems where events have both categorical outcomes and measured durations/values."
      />

      {/* Theory Section */}
      <Card className="bg-gradient-to-r from-pink-50 to-purple-50 border-pink-200">
        <h3 className="text-lg font-bold text-pink-900 mb-3">📚 Mixed RV Characteristics</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-pink-800 mb-2">Definition:</h4>
            <p className="text-pink-700">
              A mixed random variable has both discrete and continuous components. 
              CDF has both jumps (discrete) and continuous portions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-pink-800 mb-2">Mathematical Form:</h4>
            <p className="text-pink-700 font-mono text-xs">
              F(x) = Σ pᵢ·I(x ≥ xᵢ) + ∫ f(t)dt
            </p>
            <p className="text-pink-700 mt-1">Discrete jumps + continuous density</p>
          </div>
        </div>
      </Card>

      {/* Interactive Example 1: Service Availability */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Layers size={20} className="text-blue-600" />
            Mixed RV: Service Availability Model
          </h3>
          
          <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900">
              <strong>Discrete Component:</strong> Service state (UP=1, DOWN=0)
            </p>
            <p className="text-sm text-blue-900 mt-1">
              <strong>Continuous Component:</strong> Duration of downtime (when DOWN)
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Uptime Probability: {(uptimeProb * 100).toFixed(1)}%
              </label>
              <input 
                type="range" min="0.80" max="0.999" step="0.001" 
                value={uptimeProb} 
                onChange={(e) => setUptimeProb(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-gray-600 mt-1">
                <span>P(UP) = {(pUp * 100).toFixed(1)}%</span>
                <span>P(DOWN) = {(pDown * 100).toFixed(1)}%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mean Downtime (when DOWN): {meanDowntime} min
              </label>
              <input 
                type="range" min="5" max="120" step="5" 
                value={meanDowntime} 
                onChange={(e) => setMeanDowntime(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg space-y-3">
            <h4 className="font-semibold text-gray-800 mb-2">Computed Probabilities:</h4>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">P(Service is UP):</span>
              <span className="font-bold text-green-600">{(pUp * 100).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">P(DOWN AND &lt; 30 min):</span>
              <span className="font-bold text-yellow-600">{(prob30MinDowntime * 100).toFixed(2)}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">P(DOWN AND &gt; 60 min):</span>
              <span className="font-bold text-red-600">{(probExtendedOutage * 100).toFixed(2)}%</span>
            </div>
            <div className="text-xs text-gray-600 mt-3 pt-2 border-t border-gray-300">
              <strong>Analysis:</strong> Given downtime occurs, mean recovery time is {meanDowntime} min (exponential distribution).
            </div>
          </div>
        </Card>

        {/* Visual Representation */}
        <Card className="bg-slate-50">
          <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wider">
            Mixed Distribution Visualization
          </h3>
          
          {/* Discrete States */}
          <div className="mb-6">
            <h4 className="text-xs font-semibold text-gray-700 mb-2">Discrete Component (States):</h4>
            <div className="flex gap-4">
              <div className="flex-1 bg-green-100 border-2 border-green-500 rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">✅</div>
                <div className="font-bold text-green-800">UP</div>
                <div className="text-sm text-green-700">{(pUp * 100).toFixed(1)}%</div>
              </div>
              <div className="flex-1 bg-red-100 border-2 border-red-500 rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">❌</div>
                <div className="font-bold text-red-800">DOWN</div>
                <div className="text-sm text-red-700">{(pDown * 100).toFixed(1)}%</div>
              </div>
            </div>
          </div>

          {/* Continuous Downtime Distribution */}
          <div>
            <h4 className="text-xs font-semibold text-gray-700 mb-2">
              Continuous Component (Downtime Duration | DOWN):
            </h4>
            <div className="bg-white p-4 rounded border border-gray-200">
              <div className="space-y-1">
                {[10, 20, 30, 60, 90, 120].map((time) => {
                  const prob = exponentialPDF(time, lambda) * 10; // scaled for visualization
                  return (
                    <div key={time} className="flex items-center gap-2">
                      <span className="text-xs font-mono w-12 text-gray-600">{time}m</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-4">
                        <div 
                          className="bg-gradient-to-r from-red-500 to-orange-500 h-4 rounded-full transition-all"
                          style={{ width: `${Math.min(prob * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 w-16 text-right">
                        {(exponentialCDF(time, lambda) * 100).toFixed(0)}%
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Probability density (left) and cumulative probability (right) for downtime duration
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Request Outcome Example */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-lg font-bold text-purple-900 mb-4">
          📡 Mixed RV Example: Request Outcome
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Success Rate: {(successRate * 100).toFixed(1)}%
            </label>
            <input 
              type="range" min="0.80" max="0.99" step="0.01" 
              value={successRate} 
              onChange={(e) => setSuccessRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
            />
            <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">
              Mean Success Response Time: {meanSuccessTime} ms
            </label>
            <input 
              type="range" min="50" max="500" step="10" 
              value={meanSuccessTime} 
              onChange={(e) => setMeanSuccessTime(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
          <div className="bg-white p-4 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between p-2 bg-green-50 rounded">
              <span className="text-gray-700">Success (continuous response time):</span>
              <span className="font-bold text-green-700">{(successRate * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between p-2 bg-red-50 rounded">
              <span className="text-gray-700">Failure (instant, no response time):</span>
              <span className="font-bold text-red-700">{((1-successRate) * 100).toFixed(1)}%</span>
            </div>
            <p className="text-xs text-gray-600 mt-3 pt-2 border-t">
              <strong>Model:</strong> Discrete outcome (success/fail) + continuous measure (response time only when successful)
            </p>
          </div>
        </div>
      </Card>

      {/* Real-world Examples Grid */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          🎯 Mixed RV Examples in Microservices
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mixedExamples.map((example, idx) => (
            <div 
              key={idx}
              className={`bg-gradient-to-br ${example.color} p-[2px] rounded-lg hover:shadow-lg transition-shadow`}
            >
              <div className="bg-white rounded-lg p-4 h-full">
                <div className="text-3xl mb-2">{example.icon}</div>
                <h4 className="font-bold text-gray-800 mb-2">{example.name}</h4>
                <div className="space-y-1 text-xs">
                  <div className="bg-blue-50 p-2 rounded">
                    <strong className="text-blue-800">Discrete:</strong>
                    <p className="text-blue-700">{example.discrete}</p>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <strong className="text-purple-800">Continuous:</strong>
                    <p className="text-purple-700">{example.continuous}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Insights */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <h4 className="font-bold text-blue-900 mb-3">🔍 Identification</h4>
          <p className="text-sm text-blue-800">
            A RV is mixed if it combines categorical/count outcomes with measured continuous values,
            or has probability mass at discrete points plus continuous density elsewhere.
          </p>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <h4 className="font-bold text-purple-900 mb-3">📐 CDF Structure</h4>
          <p className="text-sm text-purple-800">
            Mixed RV has a CDF with both jump discontinuities (from discrete component) 
            and continuous segments (from continuous component). Not purely smooth or stepwise.
          </p>
        </Card>

        <Card className="bg-pink-50 border-pink-200">
          <h4 className="font-bold text-pink-900 mb-3">💡 Real Usage</h4>
          <p className="text-sm text-pink-800">
            Very common in systems: service states with durations, request outcomes with response times,
            queue lengths with waiting times. Essential for realistic modeling.
          </p>
        </Card>
      </div>

      {/* Comparison Table */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Quick Comparison Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left font-semibold">Type</th>
                <th className="p-3 text-left font-semibold">Values</th>
                <th className="p-3 text-left font-semibold">PMF/PDF</th>
                <th className="p-3 text-left font-semibold">Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-blue-50">
                <td className="p-3 font-semibold text-blue-700">Discrete</td>
                <td className="p-3">Countable (0,1,2,...)</td>
                <td className="p-3 font-mono text-xs">PMF: P(X=k)</td>
                <td className="p-3">Request count, error count</td>
              </tr>
              <tr className="hover:bg-purple-50">
                <td className="p-3 font-semibold text-purple-700">Continuous</td>
                <td className="p-3">Any real value in interval</td>
                <td className="p-3 font-mono text-xs">PDF: f(x)</td>
                <td className="p-3">Response time, CPU usage</td>
              </tr>
              <tr className="hover:bg-pink-50">
                <td className="p-3 font-semibold text-pink-700">Mixed</td>
                <td className="p-3">Both discrete + continuous</td>
                <td className="p-3 font-mono text-xs">PMF + PDF</td>
                <td className="p-3">Service state + downtime</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default MixedRVModule;
