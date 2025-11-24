import React, { useState } from 'react';
import { TrendingUp, Info } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const GaussianModule = () => {
  const [mu, setMu] = useState(100); // Mean (μ)
  const [sigma, setSigma] = useState(15); // Standard deviation (σ)
  const [xValue, setXValue] = useState(115);
  const [noiseLevel, setNoiseLevel] = useState(0);

  // Normal PDF
  const normalPDF = (x, mean, stdDev) => {
    const coefficient = 1 / (stdDev * Math.sqrt(2 * Math.PI));
    const exponent = -Math.pow(x - mean, 2) / (2 * Math.pow(stdDev, 2));
    return coefficient * Math.exp(exponent);
  };

  // Normal CDF using error function approximation
  const normalCDF = (x, mean, stdDev) => {
    const z = (x - mean) / stdDev;
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  };

  // Q-function: Q(z) = P(Z > z) for standard normal
  const qFunction = (z) => {
    return 1 - normalCDF(z, 0, 1);
  };

  // Z-score (standardization)
  const zScore = (xValue - mu) / sigma;

  // Generate PDF curve data
  const generatePDFData = () => {
    const data = [];
    const min = mu - 4 * sigma;
    const max = mu + 4 * sigma;
    const step = (max - min) / 200;
    
    // Pre-calculate noise offset using noiseLevel percentage to avoid calling Math.random during render
    const noiseOffset = noiseLevel > 0 ? (mu * (noiseLevel / 100)) : 0;
    
    for (let x = min; x <= max; x += step) {
      // Add Gaussian noise if enabled (using pre-calculated offset)
      const noisyMean = noiseLevel > 0 ? mu + noiseOffset * Math.sin(x / 10) : mu;
      data.push({
        x: x,
        y: normalPDF(x, noisyMean, sigma)
      });
    }
    return data;
  };

  const pdfData = generatePDFData();
  const maxPDF = Math.max(...pdfData.map(d => d.y));

  // Key percentiles
  const percentile68 = { lower: mu - sigma, upper: mu + sigma };
  const percentile95 = { lower: mu - 2 * sigma, upper: mu + 2 * sigma };
  const percentile997 = { lower: mu - 3 * sigma, upper: mu + 3 * sigma };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Gaussian (Normal) Random Variable" 
        icon={TrendingUp}
        description="Most important continuous distribution. Models response times, measurement errors, and system metrics with natural variation."
      />

      {/* Theory Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Info size={20} />
            PDF (Probability Density Function)
          </h3>
          <div className="space-y-2 text-sm text-blue-800">
            <div className="bg-white p-3 rounded font-mono text-xs overflow-x-auto">
              f(x) = (1/(σ√(2π))) × e^(-(x-μ)²/(2σ²))
            </div>
            <p><strong>μ (mu):</strong> Mean - center/location of distribution</p>
            <p><strong>σ (sigma):</strong> Standard deviation - spread/width</p>
            <p><strong>σ²:</strong> Variance - measure of dispersion</p>
            <p className="text-xs text-blue-600 mt-2">Bell-shaped, symmetric around μ</p>
          </div>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <h3 className="text-lg font-bold text-purple-900 mb-3 flex items-center gap-2">
            <Info size={20} />
            CDF (Cumulative Distribution Function)
          </h3>
          <div className="space-y-2 text-sm text-purple-800">
            <div className="bg-white p-3 rounded font-mono text-xs">
              F(x) = Φ((x-μ)/σ) = P(X ≤ x)
            </div>
            <p><strong>Φ (Phi):</strong> Standard normal CDF (μ=0, σ=1)</p>
            <p><strong>Q-function:</strong> Q(z) = 1 - Φ(z) = P(Z &gt; z)</p>
            <p><strong>Z-score:</strong> z = (x-μ)/σ (standardization)</p>
            <p className="text-xs text-purple-600 mt-2">S-shaped curve, 0 to 1</p>
          </div>
        </Card>
      </div>

      {/* Interactive Controls */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Interactive Gaussian Distribution</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mean (μ): {mu} ms
              </label>
              <input 
                type="range" min="50" max="200" step="5" 
                value={mu} 
                onChange={(e) => setMu(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-gray-500 mt-1">Center of distribution (average response time)</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Std Deviation (σ): {sigma} ms
              </label>
              <input 
                type="range" min="5" max="50" step="1" 
                value={sigma} 
                onChange={(e) => setSigma(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <p className="text-xs text-gray-500 mt-1">Spread/variability of response times</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Calculate P(X ≤ {xValue}):
              </label>
              <input 
                type="range" min={mu - 3*sigma} max={mu + 3*sigma} step="1" 
                value={xValue} 
                onChange={(e) => setXValue(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gaussian Noise Level: {noiseLevel}
              </label>
              <input 
                type="range" min="0" max="20" step="1" 
                value={noiseLevel} 
                onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />
              <p className="text-xs text-gray-500 mt-1">Add random noise to simulate real-world variability</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Calculated Values:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">PDF at x={xValue}:</span>
                  <span className="font-bold text-blue-600">{normalPDF(xValue, mu, sigma).toFixed(6)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">CDF P(X ≤ {xValue}):</span>
                  <span className="font-bold text-purple-600">{(normalCDF(xValue, mu, sigma) * 100).toFixed(2)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">P(X &gt; {xValue}):</span>
                  <span className="font-bold text-red-600">{((1 - normalCDF(xValue, mu, sigma)) * 100).toFixed(2)}%</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Standardization:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-700">Z-score:</span>
                  <span className="font-bold text-purple-600">{zScore.toFixed(3)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Φ(z):</span>
                  <span className="font-bold text-indigo-600">{normalCDF(zScore, 0, 1).toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Q(z):</span>
                  <span className="font-bold text-pink-600">{qFunction(zScore).toFixed(4)}</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                z = (x - μ) / σ = ({xValue} - {mu}) / {sigma}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Visualization */}
      <Card className="bg-slate-50">
        <h3 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wider">
          Probability Density Function (PDF)
        </h3>
        <div className="relative h-80 bg-white rounded border border-gray-200 p-4">
          <svg viewBox="0 0 800 300" className="w-full h-full">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
              <line 
                key={frac}
                x1="40" 
                y1={280 - frac * 240} 
                x2="780" 
                y2={280 - frac * 240} 
                stroke="#e5e7eb" 
                strokeWidth="1"
              />
            ))}

            {/* Axes */}
            <line x1="40" y1="280" x2="780" y2="280" stroke="#1f2937" strokeWidth="2" />
            <line x1="40" y1="20" x2="40" y2="280" stroke="#1f2937" strokeWidth="2" />

            {/* Mean line */}
            <line 
              x1={40 + (800 - 80) / 2} 
              y1="20" 
              x2={40 + (800 - 80) / 2} 
              y2="280" 
              stroke="#3b82f6" 
              strokeWidth="2" 
              strokeDasharray="5,5"
            />
            
            {/* Standard deviation markers */}
            {[-3, -2, -1, 1, 2, 3].map((sd) => (
              <line 
                key={sd}
                x1={40 + (800 - 80) / 2 + sd * (800 - 80) / 8} 
                y1="275" 
                x2={40 + (800 - 80) / 2 + sd * (800 - 80) / 8} 
                y2="285" 
                stroke="#6b7280" 
                strokeWidth="1"
              />
            ))}

            {/* PDF Curve */}
            <path
              d={pdfData.map((d, i) => {
                const x = 40 + ((d.x - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80);
                const y = 280 - (d.y / maxPDF) * 240;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="3"
            />

            {/* Area under curve up to xValue */}
            <path
              d={`M ${pdfData.filter(d => d.x <= xValue).map((d, i) => {
                const x = 40 + ((d.x - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80);
                const y = 280 - (d.y / maxPDF) * 240;
                return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')} L ${40 + ((xValue - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80)} 280 L 40 280 Z`}
              fill="rgba(34, 197, 94, 0.2)"
              stroke="none"
            />

            {/* X value marker */}
            <line 
              x1={40 + ((xValue - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80)} 
              y1="20" 
              x2={40 + ((xValue - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80)} 
              y2="280" 
              stroke="#ef4444" 
              strokeWidth="2"
            />

            {/* Labels */}
            <text x="400" y="298" textAnchor="middle" className="text-xs fill-gray-600 font-semibold">x (Response Time in ms)</text>
            <text x="25" y="150" textAnchor="middle" className="text-xs fill-gray-600 font-semibold" transform="rotate(-90 25 150)">Density</text>
            <text x={40 + (800 - 80) / 2} y="15" textAnchor="middle" className="text-sm fill-blue-600 font-bold">μ = {mu}</text>
            <text x={40 + ((xValue - (mu - 4 * sigma)) / (8 * sigma)) * (800 - 80)} y="15" textAnchor="middle" className="text-xs fill-red-600 font-bold">x = {xValue}</text>
          </svg>
        </div>
        <p className="text-xs text-gray-500 mt-3 text-center">
          Bell curve showing Gaussian PDF. Green area = P(X ≤ {xValue}) = {(normalCDF(xValue, mu, sigma) * 100).toFixed(1)}%
        </p>
      </Card>

      {/* 68-95-99.7 Rule */}
      <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
        <h3 className="text-lg font-bold text-indigo-900 mb-4">📊 Empirical Rule (68-95-99.7)</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border-2 border-blue-400">
            <div className="text-3xl font-bold text-blue-600 mb-1">68%</div>
            <p className="text-sm text-gray-700 mb-2">within μ ± σ</p>
            <div className="text-xs font-mono bg-blue-50 p-2 rounded">
              [{percentile68.lower.toFixed(1)}, {percentile68.upper.toFixed(1)}] ms
            </div>
            <p className="text-xs text-gray-600 mt-2">1 standard deviation</p>
          </div>
          <div className="bg-white p-4 rounded-lg border-2 border-purple-400">
            <div className="text-3xl font-bold text-purple-600 mb-1">95%</div>
            <p className="text-sm text-gray-700 mb-2">within μ ± 2σ</p>
            <div className="text-xs font-mono bg-purple-50 p-2 rounded">
              [{percentile95.lower.toFixed(1)}, {percentile95.upper.toFixed(1)}] ms
            </div>
            <p className="text-xs text-gray-600 mt-2">2 standard deviations</p>
          </div>
          <div className="bg-white p-4 rounded-lg border-2 border-pink-400">
            <div className="text-3xl font-bold text-pink-600 mb-1">99.7%</div>
            <p className="text-sm text-gray-700 mb-2">within μ ± 3σ</p>
            <div className="text-xs font-mono bg-pink-50 p-2 rounded">
              [{percentile997.lower.toFixed(1)}, {percentile997.upper.toFixed(1)}] ms
            </div>
            <p className="text-xs text-gray-600 mt-2">3 standard deviations</p>
          </div>
        </div>
      </Card>

      {/* Q-Function and Phi Table */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold text-gray-800 mb-3">📈 Φ (Phi) - Standard Normal CDF</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">z</th>
                  <th className="p-2 text-right">Φ(z)</th>
                  <th className="p-2 text-right">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((z) => (
                  <tr key={z} className="hover:bg-blue-50">
                    <td className="p-2 font-mono">{z.toFixed(1)}</td>
                    <td className="p-2 text-right font-bold text-blue-600">{normalCDF(z, 0, 1).toFixed(4)}</td>
                    <td className="p-2 text-right text-gray-600">{(normalCDF(z, 0, 1) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">P(Z ≤ z) for standard normal (μ=0, σ=1)</p>
        </Card>

        <Card>
          <h3 className="text-lg font-bold text-gray-800 mb-3">📉 Q-Function (Tail Probability)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">z</th>
                  <th className="p-2 text-right">Q(z)</th>
                  <th className="p-2 text-right">Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((z) => (
                  <tr key={z} className="hover:bg-pink-50">
                    <td className="p-2 font-mono">{z.toFixed(1)}</td>
                    <td className="p-2 text-right font-bold text-pink-600">{qFunction(z).toFixed(4)}</td>
                    <td className="p-2 text-right text-gray-600">{(qFunction(z) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">Q(z) = P(Z &gt; z) = 1 - Φ(z)</p>
        </Card>
      </div>

      {/* Microservices Application */}
      <Card className="bg-green-50 border-green-200">
        <h3 className="text-lg font-bold text-green-900 mb-3">🎯 Application in Microservices</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-green-800">
          <div>
            <h4 className="font-semibold mb-2">Response Time Analysis:</h4>
            <ul className="space-y-1">
              <li>• Model API latency with Gaussian RV</li>
              <li>• Calculate SLA compliance probabilities</li>
              <li>• Identify outliers (&gt; 3σ)</li>
              <li>• Set performance thresholds</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">With Gaussian Noise:</h4>
            <ul className="space-y-1">
              <li>• Real systems have measurement noise</li>
              <li>• Network jitter adds variability</li>
              <li>• Multiple noise sources combine</li>
              <li>• Central Limit Theorem → Normal</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GaussianModule;
