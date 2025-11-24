import React, { useState } from 'react';
import { Activity, BarChart2 } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ContinuousRVModule = () => {
  // Scenario: Response time analysis (Exponential and Normal distributions)
  const [meanResponseTime, setMeanResponseTime] = useState(200); // milliseconds
  const [stdDev, setStdDev] = useState(50); // standard deviation
  const [threshold, setThreshold] = useState(250); // SLA threshold

  // Normal PDF approximation
  const normalPDF = (x, mu, sigma) => {
    const coefficient = 1 / (sigma * Math.sqrt(2 * Math.PI));
    const exponent = -Math.pow(x - mu, 2) / (2 * Math.pow(sigma, 2));
    return coefficient * Math.exp(exponent);
  };

  // Normal CDF approximation (using error function approximation)
  const normalCDF = (x, mu, sigma) => {
    const z = (x - mu) / sigma;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  };

  // Generate PDF data for visualization
  const generatePDFData = () => {
    const data = [];
    const min = meanResponseTime - 3 * stdDev;
    const max = meanResponseTime + 3 * stdDev;
    const step = (max - min) / 100;
    
    for (let x = min; x <= max; x += step) {
      data.push({
        x: x,
        y: normalPDF(x, meanResponseTime, stdDev)
      });
    }
    return data;
  };

  const pdfData = generatePDFData();
  const maxPDF = Math.max(...pdfData.map(d => d.y));

  // Calculate probabilities
  const probExceedThreshold = 1 - normalCDF(threshold, meanResponseTime, stdDev);
  const probWithinSLA = normalCDF(threshold, meanResponseTime, stdDev);

  // Exponential distribution for inter-arrival times
  const [arrivalRate, setArrivalRate] = useState(0.1); // λ = 0.1 requests per ms = 100 requests/sec

  const exponentialCDF = (x, lambda) => {
    if (x < 0) return 0;
    return 1 - Math.exp(-lambda * x);
  };

  // Continuous metrics examples
  const continuousMetrics = [
    { name: 'Response Time', description: 'Time from request to response', unit: 'ms', icon: '⏱️', dist: 'Normal/Exponential' },
    { name: 'CPU Usage', description: 'Processor utilization percentage', unit: '%', icon: '🔧', dist: 'Beta/Normal' },
    { name: 'Memory Usage', description: 'RAM consumption over time', unit: 'GB', icon: '💾', dist: 'Normal' },
    { name: 'Network Latency', description: 'Time for data packet transmission', unit: 'ms', icon: '🌐', dist: 'Exponential' },
    { name: 'Throughput', description: 'Data transfer rate', unit: 'MB/s', icon: '📈', dist: 'Normal' },
    { name: 'Inter-arrival Time', description: 'Time between consecutive requests', unit: 'ms', icon: '⏲️', dist: 'Exponential' },
  ];

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Continuous Random Variables" 
        icon={Activity}
        description="Random variables that can take any value in an interval (real numbers). Examples: response time, CPU usage, memory consumption."
      />

      {/* Theory Section */}
      <Card className="bg-purple-50 border-purple-200">
        <h3 className="text-lg font-bold text-purple-900 mb-3">📚 Continuous RV Characteristics</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-purple-800 mb-2">Definition:</h4>
            <p className="text-purple-700">A random variable X is continuous if it can take any value in an interval. Example: response time ∈ [0, ∞) ms</p>
          </div>
          <div>
            <h4 className="font-semibold text-purple-800 mb-2">PDF (Probability Density Function):</h4>
            <p className="text-purple-700">f(x) describes density at point x. P(a ≤ X ≤ b) = ∫ᵃᵇ f(x)dx. Area under curve = 1.</p>
          </div>
        </div>
      </Card>

      {/* Normal Distribution: Response Time */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarChart2 size={20} className="text-purple-600" />
            Normal Distribution: Response Time Analysis
          </h3>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mean Response Time (μ): {meanResponseTime} ms
              </label>
              <input 
                type="range" min="50" max="500" step="10" 
                value={meanResponseTime} 
                onChange={(e) => setMeanResponseTime(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Std Deviation (σ): {stdDev} ms
              </label>
              <input 
                type="range" min="10" max="150" step="5" 
                value={stdDev} 
                onChange={(e) => setStdDev(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <p className="text-xs text-gray-500 mt-1">Variability in response times</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                SLA Threshold: {threshold} ms
              </label>
              <input 
                type="range" min="100" max="600" step="10" 
                value={threshold} 
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">P(X ≤ {threshold} ms):</span>
              <span className="text-2xl font-bold text-green-600">
                {(probWithinSLA * 100).toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">P(X &gt; {threshold} ms):</span>
              <span className="text-2xl font-bold text-red-600">
                {(probExceedThreshold * 100).toFixed(2)}%
              </span>
            </div>
            <div className="text-xs text-gray-600 mt-2 pt-2 border-t border-gray-300">
              <strong>SLA Compliance:</strong> {(probWithinSLA * 100).toFixed(1)}% of requests complete within {threshold}ms threshold.
            </div>
          </div>
        </Card>

        {/* PDF Visualization */}
        <Card className="bg-slate-50">
          <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wider">
            Probability Density Function (PDF)
          </h3>
          <div className="relative h-64 bg-white rounded border border-gray-200 p-4">
            <svg viewBox="0 0 400 200" className="w-full h-full">
              {/* Axes */}
              <line x1="30" y1="180" x2="380" y2="180" stroke="#94a3b8" strokeWidth="2" />
              <line x1="30" y1="10" x2="30" y2="180" stroke="#94a3b8" strokeWidth="2" />
              
              {/* Threshold line */}
              <line 
                x1={30 + ((threshold - (meanResponseTime - 3 * stdDev)) / (6 * stdDev)) * 350} 
                y1="10" 
                x2={30 + ((threshold - (meanResponseTime - 3 * stdDev)) / (6 * stdDev)) * 350} 
                y2="180" 
                stroke="#ef4444" 
                strokeWidth="2" 
                strokeDasharray="4"
              />
              
              {/* PDF Curve */}
              <path
                d={`M ${pdfData.map((d, i) => {
                  const x = 30 + (i / pdfData.length) * 350;
                  const y = 180 - (d.y / maxPDF) * 160;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')}`}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="3"
              />
              
              {/* Area under curve (SLA compliant) */}
              <path
                d={`M ${pdfData.filter(d => d.x <= threshold).map((d, i) => {
                  const x = 30 + (pdfData.indexOf(d) / pdfData.length) * 350;
                  const y = 180 - (d.y / maxPDF) * 160;
                  return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                }).join(' ')} L ${30 + ((threshold - (meanResponseTime - 3 * stdDev)) / (6 * stdDev)) * 350} 180 L 30 180 Z`}
                fill="rgba(34, 197, 94, 0.2)"
                stroke="none"
              />
              
              {/* Labels */}
              <text x="200" y="198" textAnchor="middle" className="text-xs fill-gray-600">Response Time (ms)</text>
              <text x="15" y="100" textAnchor="middle" className="text-xs fill-gray-600" transform="rotate(-90 15 100)">Density</text>
              <text x={30 + ((threshold - (meanResponseTime - 3 * stdDev)) / (6 * stdDev)) * 350} y="25" textAnchor="middle" className="text-xs fill-red-600 font-bold">SLA</text>
            </svg>
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Bell curve showing response time distribution. Green area = SLA compliant
          </p>
        </Card>
      </div>

      {/* Exponential Distribution Section */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-lg font-bold text-cyan-900 mb-4">
          ⚡ Exponential Distribution: Inter-Arrival Times
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Arrival Rate (λ): {arrivalRate.toFixed(3)} requests/ms ({(arrivalRate * 1000).toFixed(0)} req/sec)
            </label>
            <input 
              type="range" min="0.01" max="0.5" step="0.01" 
              value={arrivalRate} 
              onChange={(e) => setArrivalRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
            />
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">Mean inter-arrival time:</span>
                <span className="font-bold text-cyan-700">{(1/arrivalRate).toFixed(2)} ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">P(next request &lt; 10ms):</span>
                <span className="font-bold text-cyan-700">{(exponentialCDF(10, arrivalRate) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">P(gap &gt; 20ms):</span>
                <span className="font-bold text-cyan-700">{((1 - exponentialCDF(20, arrivalRate)) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <p className="text-sm text-gray-700 mb-2">
              <strong className="text-cyan-900">Memoryless Property:</strong> The exponential distribution models the time between events in a Poisson process.
            </p>
            <p className="text-xs text-gray-600">
              Used for: Time between API requests, time until next failure, service time for requests.
              PDF: f(x) = λe^(-λx) for x ≥ 0
            </p>
          </div>
        </div>
      </Card>

      {/* Real-world Examples */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          🎯 Continuous RV Examples in Microservices
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {continuousMetrics.map((metric, idx) => (
            <div 
              key={idx}
              className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg border border-purple-200 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-2">{metric.icon}</div>
              <h4 className="font-bold text-gray-800 mb-1">{metric.name}</h4>
              <p className="text-xs text-gray-600 mb-2">{metric.description}</p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded font-mono">
                  {metric.unit}
                </span>
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">
                  {metric.dist}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Key Properties */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-green-50 border-green-200">
          <h4 className="font-bold text-green-900 mb-3">✅ When to Use Continuous RV</h4>
          <ul className="space-y-2 text-sm text-green-800">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Measurements on a continuous scale (time, weight, temperature)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Performance metrics (latency, throughput, CPU %)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Can take infinitely many values in any interval</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span>Probability at exact point is 0 (only intervals have probability)</span>
            </li>
          </ul>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <h4 className="font-bold text-orange-900 mb-3">📊 Common Distributions</h4>
          <ul className="space-y-2 text-sm text-orange-800">
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Normal</span>
              <span>Response times, CPU usage (symmetric)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Exponential</span>
              <span>Inter-arrival times, service times</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Uniform</span>
              <span>Equal probability over an interval</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-mono text-xs bg-orange-200 px-1 rounded">Lognormal</span>
              <span>Highly variable response times (skewed)</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default ContinuousRVModule;
