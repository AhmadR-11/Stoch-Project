import React, { useState } from 'react';
import { Activity, Clock, Zap } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ContinuousMarkovModule = () => {
  const [lambda, setLambda] = useState(2); // Arrival rate
  const [mu, setMu] = useState(3); // Service rate
  const [numServers, setNumServers] = useState(1); // c servers
  const [maxQueueSize] = useState(10);
  const [selectedRate, setSelectedRate] = useState('holding');

  // Birth-death process calculations
  const rho = lambda / mu; // Utilization for M/M/1
  const rhoC = lambda / (numServers * mu); // Utilization for M/M/c

  // M/M/1 steady-state probabilities
  const calculateMM1SteadyState = () => {
    if (rho >= 1) return null; // Unstable
    const probs = [];
    for (let n = 0; n <= maxQueueSize; n++) {
      probs.push(Math.pow(rho, n) * (1 - rho));
    }
    return probs;
  };

  // M/M/c steady-state (simplified for small c)
  const calculateMMcSteadyState = () => {
    if (rhoC >= 1) return null; // Unstable
    
    const c = numServers;
    const probs = [];
    
    // P_0 calculation (normalization constant)
    let sum = 0;
    for (let n = 0; n < c; n++) {
      sum += Math.pow(lambda / mu, n) / factorial(n);
    }
    sum += Math.pow(lambda / mu, c) / (factorial(c) * (1 - rhoC));
    const P0 = 1 / sum;
    
    // Calculate P(n) for n = 0 to maxQueueSize
    for (let n = 0; n <= Math.min(maxQueueSize, 20); n++) {
      if (n < c) {
        probs.push(P0 * Math.pow(lambda / mu, n) / factorial(n));
      } else {
        probs.push(P0 * Math.pow(lambda / mu, n) / (factorial(c) * Math.pow(c, n - c)));
      }
    }
    
    return probs;
  };

  const factorial = (n) => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const mm1Probs = calculateMM1SteadyState();
  const mmcProbs = calculateMMcSteadyState();

  // Mean queue length (L) and wait time (W)
  const L_MM1 = mm1Probs ? rho / (1 - rho) : null;
  const W_MM1 = L_MM1 ? L_MM1 / lambda : null;

  // Exponential holding time (for future visualization)
  // const generateExponentialSample = (rate, numSamples) => {
  //   const samples = [];
  //   for (let i = 0; i < numSamples; i++) {
  //     // Deterministic approximation for visualization
  //     samples.push(-Math.log(1 - (i + 0.5) / numSamples) / rate);
  //   }
  //   return samples;
  // };

  // const holdingSamples = generateExponentialSample(mu, 50);

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Continuous-Time Markov Chains (CTMC)" 
        icon={Activity}
        description="Analyze continuous-time Markov chains with exponential holding times, generator matrices, birth-death processes, and queueing systems (M/M/1, M/M/c) for microservice performance modeling."
      />

      {/* CTMC vs DTMC */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">🕐 Continuous-Time vs Discrete-Time</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Discrete-Time Markov Chain (DTMC):</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Time: n = 0, 1, 2, 3, ...</p>
              <p>• Transitions at fixed intervals</p>
              <p>• Transition matrix: <span className="font-mono">P[i][j]</span></p>
              <p>• P(i to j in 1 step)</p>
            </div>
            <div className="mt-3 bg-gray-50 p-3 rounded">
              <svg viewBox="0 0 300 80" className="w-full h-16">
                <line x1="20" y1="40" x2="280" y2="40" stroke="#333" strokeWidth="2" />
                {[50, 100, 150, 200, 250].map((x, i) => (
                  <g key={i}>
                    <circle cx={x} cy="40" r="8" fill="#3b82f6" />
                    <text x={x} y="65" textAnchor="middle" fontSize="10" fill="#666">t={i}</text>
                  </g>
                ))}
              </svg>
              <p className="text-xs text-gray-600 text-center mt-1">Discrete time steps</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Continuous-Time Markov Chain (CTMC):</h4>
            <div className="space-y-2 text-sm text-gray-700">
              <p>• Time: t ∈ [0, ∞)</p>
              <p>• Transitions at random times</p>
              <p>• Generator matrix: <span className="font-mono">Q[i][j]</span> (rates)</p>
              <p>• Exponential holding times</p>
            </div>
            <div className="mt-3 bg-gray-50 p-3 rounded">
              <svg viewBox="0 0 300 80" className="w-full h-16">
                <line x1="20" y1="40" x2="280" y2="40" stroke="#333" strokeWidth="2" />
                {[50, 95, 130, 200, 245].map((x, i) => (
                  <g key={i}>
                    <circle cx={x} cy="40" r="8" fill="#9333ea" />
                    <text x={x} y="65" textAnchor="middle" fontSize="10" fill="#666">T{i+1}</text>
                  </g>
                ))}
              </svg>
              <p className="text-xs text-gray-600 text-center mt-1">Random transition times</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Exponential Holding Times */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
          <Clock size={24} />
          Exponential Holding Times
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Properties:</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rate Parameter:
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedRate('holding')}
                    className={`px-4 py-2 rounded text-sm ${
                      selectedRate === 'holding' ? 'bg-purple-600 text-white' : 'bg-gray-200'
                    }`}
                  >
                    Holding Time
                  </button>
                  <button
                    onClick={() => setSelectedRate('memoryless')}
                    className={`px-4 py-2 rounded text-sm ${
                      selectedRate === 'memoryless' ? 'bg-purple-600 text-white' : 'bg-gray-200'
                    }`}
                  >
                    Memoryless
                  </button>
                </div>
              </div>

              {selectedRate === 'holding' ? (
                <div className="space-y-3">
                  <div className="bg-purple-50 p-3 rounded">
                    <div className="font-semibold text-purple-800 mb-1">Time in State i:</div>
                    <div className="font-mono text-sm mb-2">T ~ Exp(qᵢ)</div>
                    <p className="text-xs text-gray-600">
                      qᵢ = total rate of leaving state i
                    </p>
                    <div className="font-mono text-xs mt-2">qᵢ = -Q[i][i] = Σⱼ≠ᵢ Q[i][j]</div>
                  </div>
                  
                  <div className="bg-blue-50 p-3 rounded">
                    <div className="font-semibold text-blue-800 mb-1">Mean Holding Time:</div>
                    <div className="font-mono text-sm">E[T] = 1/qᵢ</div>
                    <p className="text-xs text-gray-600 mt-1">
                      Example: If qᵢ = 3/hr, average time in state = 20 min
                    </p>
                  </div>

                  <div className="bg-green-50 p-3 rounded">
                    <div className="font-semibold text-green-800 mb-1">Sample Distribution:</div>
                    <svg viewBox="0 0 300 150" className="w-full">
                      {/* PDF curve */}
                      <path
                        d={`M 20 130 ${Array.from({ length: 100 }, (_, i) => {
                          const x = 20 + i * 2.6;
                          const t = i * 0.1;
                          const y = 130 - mu * Math.exp(-mu * t) * 100;
                          return `L ${x} ${y}`;
                        }).join(' ')}`}
                        stroke="#10b981"
                        strokeWidth="2"
                        fill="none"
                      />
                      {/* Axes */}
                      <line x1="20" y1="130" x2="280" y2="130" stroke="#333" strokeWidth="1" />
                      <line x1="20" y1="130" x2="20" y2="20" stroke="#333" strokeWidth="1" />
                      <text x="150" y="145" textAnchor="middle" fontSize="10" fill="#666">Time (t)</text>
                      <text x="10" y="75" fontSize="10" fill="#666" transform="rotate(-90 10 75)">PDF</text>
                    </svg>
                    <p className="text-xs text-gray-600 text-center">f(t) = μe^(-μt), μ = {mu}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-purple-50 p-3 rounded">
                    <div className="font-semibold text-purple-800 mb-1">Memoryless Property:</div>
                    <div className="font-mono text-xs mb-2">P(T &gt; s+t | T &gt; s) = P(T &gt; t)</div>
                    <p className="text-xs text-gray-600">
                      Past does not affect future waiting time
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-3 rounded">
                    <div className="font-semibold text-yellow-800 mb-1">Why Exponential?</div>
                    <ul className="text-xs text-gray-700 space-y-1">
                      <li>• Only continuous memoryless distribution</li>
                      <li>• Consistent with Markov property</li>
                      <li>• Mathematically tractable</li>
                      <li>• Good approximation for many systems</li>
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-3 rounded">
                    <div className="font-semibold text-blue-800 mb-1">Microservice Example:</div>
                    <p className="text-xs text-gray-700">
                      Server has been running for 2 hours without failure. The probability 
                      it fails in the next hour is the SAME as if it just started.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Generator Matrix Q:</h4>
            <div className="space-y-3">
              <div className="bg-gray-50 p-3 rounded">
                <div className="font-semibold text-gray-800 mb-2">Structure:</div>
                <div className="font-mono text-xs space-y-1">
                  <div>Q[i][j] = transition rate from i to j (i ≠ j)</div>
                  <div>Q[i][i] = -qᵢ (negative of total exit rate)</div>
                  <div>Σⱼ Q[i][j] = 0 (rows sum to zero)</div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <div className="font-semibold text-blue-800 mb-2">Example 3×3 Generator:</div>
                <table className="w-full text-xs border-collapse">
                  <tbody>
                    <tr>
                      <td className="border p-1 text-center">-3</td>
                      <td className="border p-1 text-center">2</td>
                      <td className="border p-1 text-center">1</td>
                    </tr>
                    <tr>
                      <td className="border p-1 text-center">1.5</td>
                      <td className="border p-1 text-center">-4.5</td>
                      <td className="border p-1 text-center">3</td>
                    </tr>
                    <tr>
                      <td className="border p-1 text-center">0.5</td>
                      <td className="border p-1 text-center">1</td>
                      <td className="border p-1 text-center">-1.5</td>
                    </tr>
                  </tbody>
                </table>
                <p className="text-xs text-gray-600 mt-1">Row sums = 0 ✓</p>
              </div>

              <div className="bg-green-50 p-3 rounded">
                <div className="font-semibold text-green-800 mb-2">Relationship to DTMC:</div>
                <div className="font-mono text-xs mb-1">P(i to j | jump) = Q[i][j] / qᵢ</div>
                <p className="text-xs text-gray-600">
                  Embedded DTMC: which state to jump to, given leaving i
                </p>
              </div>

              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-2">Kolmogorov Equations:</div>
                <div className="space-y-1 text-xs">
                  <div className="font-mono">Forward: P'(t) = P(t)Q</div>
                  <div className="font-mono">Backward: P'(t) = QP(t)</div>
                  <div className="text-gray-600 mt-1">
                    Describes evolution of transition probabilities
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Birth-Death Processes */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <Zap size={24} />
          Birth-Death Processes
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Definition:</h4>
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>Birth-Death Process:</strong> CTMC where state changes by ±1 only
                </p>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• <strong>Birth (n → n+1):</strong> Rate λₙ</li>
                  <li>• <strong>Death (n → n-1):</strong> Rate μₙ</li>
                  <li>• No jumps &gt; 1 state</li>
                </ul>
              </div>

              <div className="bg-white p-2 rounded border">
                <svg viewBox="0 0 400 120" className="w-full">
                  {/* States */}
                  {[0, 1, 2, 3, 4].map((n) => (
                    <g key={n}>
                      <circle cx={50 + n * 80} cy="60" r="20" fill="#3b82f6" opacity="0.2" stroke="#3b82f6" strokeWidth="2" />
                      <text x={50 + n * 80} y="65" textAnchor="middle" fontSize="14" fill="#333">{n}</text>
                    </g>
                  ))}
                  
                  {/* Birth arrows (up) */}
                  {[0, 1, 2, 3].map((n) => (
                    <g key={`birth-${n}`}>
                      <line x1={70 + n * 80} y1="50" x2={110 + n * 80} y2="50" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-birth)" />
                      <text x={90 + n * 80} y="45" textAnchor="middle" fontSize="10" fill="#10b981">λ</text>
                    </g>
                  ))}
                  
                  {/* Death arrows (down) */}
                  {[1, 2, 3, 4].map((n) => (
                    <g key={`death-${n}`}>
                      <line x1={70 + n * 80} y1="70" x2={110 + n * 80} y2="70" stroke="#ef4444" strokeWidth="2" markerStart="url(#arrow-death)" />
                      <text x={90 + n * 80} y="85" textAnchor="middle" fontSize="10" fill="#ef4444">μ</text>
                    </g>
                  ))}

                  <defs>
                    <marker id="arrow-birth" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                    </marker>
                    <marker id="arrow-death" markerWidth="10" markerHeight="7" refX="1" refY="3.5" orient="auto">
                      <polygon points="10 0, 0 3.5, 10 7" fill="#ef4444" />
                    </marker>
                  </defs>
                </svg>
                <p className="text-xs text-gray-600 text-center mt-1">
                  Green: Births (λ), Red: Deaths (μ)
                </p>
              </div>

              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-1">Applications:</div>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• Queue length (arrivals/departures)</li>
                  <li>• Population dynamics</li>
                  <li>• Server workload</li>
                  <li>• Active connections</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Steady-State Solution:</h4>
            <div className="space-y-3">
              <div className="bg-green-50 p-3 rounded">
                <div className="font-semibold text-green-800 mb-2">Balance Equations:</div>
                <div className="font-mono text-xs space-y-1">
                  <div>λₙπₙ = μₙ₊₁πₙ₊₁</div>
                  <div className="text-gray-600">(Flow in = Flow out)</div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <div className="font-semibold text-blue-800 mb-2">Recursive Solution:</div>
                <div className="font-mono text-xs space-y-1">
                  <div>πₙ = (λ₀λ₁...λₙ₋₁)/(μ₁μ₂...μₙ) × π₀</div>
                  <div className="text-gray-600 mt-2">Normalize: Σπₙ = 1</div>
                </div>
              </div>

              <div className="bg-yellow-50 p-3 rounded">
                <div className="font-semibold text-yellow-800 mb-2">Special Case: M/M/1 Queue</div>
                <div className="space-y-1 text-xs">
                  <div>λₙ = λ (constant arrival)</div>
                  <div>μₙ = μ (constant service)</div>
                  <div>ρ = λ/μ (utilization)</div>
                  <div className="font-mono mt-2">πₙ = (1-ρ)ρⁿ if ρ &lt; 1</div>
                </div>
              </div>

              <div className="bg-orange-50 p-3 rounded">
                <div className="font-semibold text-orange-800 mb-2">Stability Condition:</div>
                <div className="text-xs">
                  For steady-state to exist:<br/>
                  <span className="font-mono">λ &lt; μ</span> (arrivals &lt; service capacity)
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* M/M/1 Queue Simulator */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4">📊 M/M/1 Queue Analyzer</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Parameters:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Arrival Rate (λ): {lambda} requests/sec
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="5"
                  step="0.5"
                  value={lambda}
                  onChange={(e) => setLambda(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Rate (μ): {mu} requests/sec
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={mu}
                  onChange={(e) => setMu(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <div className="flex justify-between text-sm mb-2">
                  <span>Utilization (ρ):</span>
                  <span className={`font-bold ${rho >= 1 ? 'text-red-600' : rho > 0.8 ? 'text-yellow-600' : 'text-green-600'}`}>
                    {rho.toFixed(3)} {rho >= 1 ? '⚠️ Unstable' : '✓'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-full ${rho >= 1 ? 'bg-red-500' : rho > 0.8 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(rho * 100, 100)}%` }}
                  />
                </div>
              </div>

              {mm1Probs && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm p-2 bg-blue-50 rounded">
                    <span>Mean Queue Length (L):</span>
                    <span className="font-mono font-bold">{L_MM1.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm p-2 bg-purple-50 rounded">
                    <span>Mean Wait Time (W):</span>
                    <span className="font-mono font-bold">{W_MM1.toFixed(2)} sec</span>
                  </div>
                  <div className="flex justify-between text-sm p-2 bg-green-50 rounded">
                    <span>P(system empty):</span>
                    <span className="font-mono font-bold">{mm1Probs[0].toFixed(4)}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Steady-State Distribution:</h4>
            {mm1Probs ? (
              <div className="space-y-3">
                <div className="h-48 bg-gray-50 rounded p-2">
                  <svg viewBox="0 0 300 180" className="w-full h-full">
                    {/* Bars */}
                    {mm1Probs.slice(0, 10).map((p, n) => {
                      const barHeight = p * 500;
                      const x = 20 + n * 28;
                      return (
                        <g key={n}>
                          <rect
                            x={x}
                            y={160 - barHeight}
                            width="20"
                            height={barHeight}
                            fill="#3b82f6"
                            opacity="0.7"
                          />
                          <text x={x + 10} y="175" textAnchor="middle" fontSize="10" fill="#666">{n}</text>
                        </g>
                      );
                    })}
                    {/* Axes */}
                    <line x1="15" y1="160" x2="295" y2="160" stroke="#333" strokeWidth="1" />
                    <text x="150" y="10" textAnchor="middle" fontSize="12" fill="#333" fontWeight="bold">πₙ vs n</text>
                  </svg>
                </div>

                <div className="max-h-32 overflow-y-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border p-1">n</th>
                        <th className="border p-1">πₙ</th>
                        <th className="border p-1">%</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mm1Probs.slice(0, 10).map((p, n) => (
                        <tr key={n}>
                          <td className="border p-1 text-center">{n}</td>
                          <td className="border p-1 text-center font-mono">{p.toFixed(5)}</td>
                          <td className="border p-1 text-center">{(p * 100).toFixed(2)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-red-50 p-4 rounded text-center">
                <p className="text-red-800 font-semibold">System Unstable!</p>
                <p className="text-sm text-red-700 mt-2">
                  λ ≥ μ: Arrivals exceed service capacity. Queue grows without bound.
                </p>
                <p className="text-xs text-red-600 mt-1">
                  Reduce λ or increase μ for steady-state.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* M/M/c Queue */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">🔧 M/M/c Queue (Multiple Servers)</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Configuration:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Servers (c): {numServers}
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="1"
                  value={numServers}
                  onChange={(e) => setNumServers(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <div className="text-sm space-y-1">
                  <div className="flex justify-between">
                    <span>λ (arrival):</span>
                    <span className="font-mono">{lambda}/sec</span>
                  </div>
                  <div className="flex justify-between">
                    <span>μ (service):</span>
                    <span className="font-mono">{mu}/sec</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total capacity:</span>
                    <span className="font-mono">{numServers} × {mu} = {numServers * mu}/sec</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span>ρ = λ/(cμ):</span>
                    <span className={`font-mono ${rhoC >= 1 ? 'text-red-600' : 'text-green-600'}`}>
                      {rhoC.toFixed(3)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <div className="font-semibold text-blue-800 mb-2">How M/M/c Works:</div>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>• {numServers} parallel servers</li>
                  <li>• Arrivals join single queue</li>
                  <li>• First available server picks next job</li>
                  <li>• All servers same rate μ</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Performance:</h4>
            {mmcProbs && rhoC < 1 ? (
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm p-2 bg-green-50 rounded">
                    <span>P(all idle):</span>
                    <span className="font-mono font-bold">{mmcProbs[0].toFixed(4)}</span>
                  </div>
                  <div className="flex justify-between text-sm p-2 bg-yellow-50 rounded">
                    <span>P(all busy, n≥c):</span>
                    <span className="font-mono font-bold">
                      {(mmcProbs.slice(numServers).reduce((a, b) => a + b, 0)).toFixed(4)}
                    </span>
                  </div>
                </div>

                <div className="h-40 bg-gray-50 rounded p-2">
                  <svg viewBox="0 0 300 150" className="w-full h-full">
                    {mmcProbs.slice(0, Math.min(15, mmcProbs.length)).map((p, n) => {
                      const barHeight = p * 400;
                      const x = 15 + n * 19;
                      const isBusy = n >= numServers;
                      return (
                        <g key={n}>
                          <rect
                            x={x}
                            y={130 - barHeight}
                            width="15"
                            height={barHeight}
                            fill={isBusy ? '#f59e0b' : '#10b981'}
                            opacity="0.7"
                          />
                          <text x={x + 7.5} y="145" textAnchor="middle" fontSize="8" fill="#666">{n}</text>
                        </g>
                      );
                    })}
                    <line x1="10" y1="130" x2="295" y2="130" stroke="#333" strokeWidth="1" />
                    <line x1={15 + numServers * 19} y1="0" x2={15 + numServers * 19} y2="130" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,3" />
                    <text x={15 + numServers * 19} y="10" fill="#ef4444" fontSize="9">c={numServers}</text>
                  </svg>
                  <p className="text-xs text-gray-600 text-center mt-1">
                    Green: &lt;c servers, Yellow: All busy + queue
                  </p>
                </div>

                <div className="bg-purple-50 p-2 rounded text-xs">
                  <strong>Benefit of c={numServers}:</strong> Reduced queueing compared to M/M/1 at same total rate.
                </div>
              </div>
            ) : (
              <div className="bg-red-50 p-4 rounded text-center">
                <p className="text-red-800 font-semibold">System Unstable!</p>
                <p className="text-sm text-red-700 mt-2">
                  λ ≥ cμ: Need more servers or higher service rate.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Key Concepts */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 CTMC Key Concepts</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-blue-50 rounded">
            <div className="font-semibold text-blue-800 mb-2">Generator Matrix Q:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Q[i][j] = transition rates</li>
              <li>• Rows sum to 0</li>
              <li>• Q[i][i] = -qᵢ (exit rate)</li>
            </ul>
          </div>
          <div className="p-3 bg-purple-50 rounded">
            <div className="font-semibold text-purple-800 mb-2">Exponential Times:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Memoryless property</li>
              <li>• Holding time ~ Exp(qᵢ)</li>
              <li>• Mean time = 1/qᵢ</li>
            </ul>
          </div>
          <div className="p-3 bg-green-50 rounded">
            <div className="font-semibold text-green-800 mb-2">M/M/c Queues:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Birth-death process</li>
              <li>• Steady-state if ρ &lt; 1</li>
              <li>• Key metrics: L, W, utilization</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ContinuousMarkovModule;
