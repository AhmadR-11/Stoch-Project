import React, { useState } from 'react';
import { Network, GitBranch, Activity } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const MarkovChainsModule = () => {
  const [selectedProperty, setSelectedProperty] = useState('memoryless');

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Introduction to Markov Chains" 
        icon={Network}
        description="Understanding Markov chains, the Markov property, state classification, and their application to modeling microservice system states, failures, and transitions."
      />

      {/* Core Theory */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
          <GitBranch size={24} />
          What is a Markov Chain?
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Definition:</h4>
            <p className="text-sm text-gray-700 mb-3">
              A <strong>Markov chain</strong> is a stochastic process with the <strong>Markov property</strong>: 
              the future state depends only on the current state, not on the sequence of events that preceded it.
            </p>
            <div className="bg-blue-50 p-3 rounded mb-3">
              <div className="font-mono text-sm mb-2">P(Xₙ₊₁ = j | X₀, X₁, ..., Xₙ) = P(Xₙ₊₁ = j | Xₙ)</div>
              <p className="text-xs text-gray-600">The "memoryless" property</p>
            </div>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Components:</strong></p>
              <ul className="space-y-1 ml-4">
                <li>• <strong>State Space S:</strong> Set of all possible states</li>
                <li>• <strong>Transition Probabilities:</strong> P(i to j)</li>
                <li>• <strong>Initial Distribution:</strong> π₀</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Types of Markov Chains:</h4>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded">
                <div className="font-semibold text-green-800 mb-1">Discrete-Time Markov Chain (DTMC)</div>
                <p className="text-xs text-gray-600">Time evolves in discrete steps: n = 0, 1, 2, ...</p>
                <div className="font-mono text-xs mt-1">Xₙ ∈ S, n ∈ {'{0, 1, 2, ...}'}</div>
              </div>
              <div className="p-3 bg-blue-50 rounded">
                <div className="font-semibold text-blue-800 mb-1">Continuous-Time Markov Chain (CTMC)</div>
                <p className="text-xs text-gray-600">Time evolves continuously: t ≥ 0</p>
                <div className="font-mono text-xs mt-1">X(t) ∈ S, t ∈ [0, ∞)</div>
              </div>
              <div className="p-3 bg-purple-50 rounded">
                <div className="font-semibold text-purple-800 mb-1">Classification by State Space:</div>
                <p className="text-xs text-gray-600">Finite: |S| &lt; ∞ (e.g., server states: UP, DOWN)</p>
                <p className="text-xs text-gray-600">Infinite: |S| = ∞ (e.g., queue length: 0, 1, 2, ...)</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Markov Property Visualization */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">🔍 The Markov Property</h3>
        
        <div className="mb-6">
          <div className="flex justify-center gap-4">
            {['memoryless', 'comparison'].map((prop) => (
              <button
                key={prop}
                onClick={() => setSelectedProperty(prop)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedProperty === prop
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {prop === 'memoryless' ? 'Memoryless Property' : 'Markov vs Non-Markov'}
              </button>
            ))}
          </div>
        </div>

        {selectedProperty === 'memoryless' ? (
          <div className="bg-white p-6 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-4">Understanding "Memoryless"</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-700 mb-3">
                  Given the present state, the past does not affect the future:
                </p>
                <div className="bg-purple-50 p-4 rounded">
                  <div className="text-center mb-3">
                    <svg viewBox="0 0 400 120" className="w-full h-24">
                      {/* Timeline */}
                      <line x1="50" y1="60" x2="350" y2="60" stroke="#333" strokeWidth="2" markerEnd="url(#arrowhead)" />
                      <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#333" />
                        </marker>
                      </defs>
                      
                      {/* States */}
                      {[
                        { x: 80, label: 'Past', color: '#d1d5db' },
                        { x: 200, label: 'Present', color: '#9333ea' },
                        { x: 320, label: 'Future', color: '#3b82f6' }
                      ].map((state, i) => (
                        <g key={i}>
                          <circle cx={state.x} cy="60" r="20" fill={state.color} opacity="0.3" stroke={state.color} strokeWidth="2" />
                          <text x={state.x} y="95" textAnchor="middle" fontSize="12" fill="#666">{state.label}</text>
                        </g>
                      ))}
                      
                      {/* Cross out past to future */}
                      <line x1="80" y1="40" x2="320" y2="80" stroke="#ef4444" strokeWidth="3" strokeDasharray="5,5" />
                      <line x1="80" y1="80" x2="320" y2="40" stroke="#ef4444" strokeWidth="3" strokeDasharray="5,5" />
                      
                      {/* Present to future arrow */}
                      <line x1="220" y1="60" x2="300" y2="60" stroke="#10b981" strokeWidth="3" markerEnd="url(#greenarrow)" />
                      <defs>
                        <marker id="greenarrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                          <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                        </marker>
                      </defs>
                    </svg>
                  </div>
                  <p className="text-xs text-gray-600 text-center">
                    ❌ Past → Future (blocked)<br/>
                    ✅ Present → Future (only path)
                  </p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-semibold text-gray-800 mb-2">Mathematical Expression:</p>
                <div className="bg-gray-50 p-3 rounded space-y-2 text-xs">
                  <div className="font-mono">P(Xₙ₊₁ = sₙ₊₁ | X₀ = s₀, X₁ = s₁, ..., Xₙ = sₙ)</div>
                  <div className="text-center">=</div>
                  <div className="font-mono">P(Xₙ₊₁ = sₙ₊₁ | Xₙ = sₙ)</div>
                </div>
                <div className="mt-3 p-3 bg-green-50 rounded">
                  <p className="text-xs text-gray-700">
                    <strong>Example:</strong> Server is currently UP. The probability it goes DOWN next depends 
                    only on current state (UP), not on how many times it failed before.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-4">Markov vs Non-Markov Processes</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-green-50 rounded-lg">
                <h5 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                  ✅ Markov Process
                </h5>
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Example:</strong> Server State Transitions
                </p>
                <div className="bg-white p-3 rounded mb-3">
                  <p className="text-xs text-gray-600 mb-2">Current State: <strong>RUNNING</strong></p>
                  <p className="text-xs text-gray-600">
                    Next state depends ONLY on being RUNNING now, not on:
                  </p>
                  <ul className="text-xs text-gray-600 ml-4 mt-1">
                    <li>• How long it's been running</li>
                    <li>• Previous failure history</li>
                    <li>• Number of past restarts</li>
                  </ul>
                </div>
                <div className="font-mono text-xs bg-green-100 p-2 rounded">
                  P(FAIL | RUNNING) = 0.01
                </div>
              </div>

              <div className="p-4 bg-red-50 rounded-lg">
                <h5 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
                  ❌ Non-Markov Process
                </h5>
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Example:</strong> Battery Degradation
                </p>
                <div className="bg-white p-3 rounded mb-3">
                  <p className="text-xs text-gray-600 mb-2">Current Charge: <strong>80%</strong></p>
                  <p className="text-xs text-gray-600">
                    Discharge rate depends on:
                  </p>
                  <ul className="text-xs text-gray-600 ml-4 mt-1">
                    <li>• Current charge (80%)</li>
                    <li>• <strong>Battery age</strong> (history matters!)</li>
                    <li>• <strong>Number of charge cycles</strong></li>
                    <li>• <strong>Past usage patterns</strong></li>
                  </ul>
                </div>
                <div className="text-xs bg-red-100 p-2 rounded">
                  Needs memory of past states
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* State Classification */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4">🏷️ State Classification</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-3">Recurrent vs Transient:</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded">
                  <div className="font-semibold text-blue-800 mb-1">Recurrent State</div>
                  <p className="text-xs text-gray-600 mb-2">
                    Once entered, the chain will return to it with probability 1
                  </p>
                  <p className="text-xs font-mono">P(return to i | start at i) = 1</p>
                  <p className="text-xs text-gray-600 mt-2">
                    <strong>Example:</strong> Normal operation state in a stable system
                  </p>
                </div>
                <div className="p-3 bg-orange-50 rounded">
                  <div className="font-semibold text-orange-800 mb-1">Transient State</div>
                  <p className="text-xs text-gray-600 mb-2">
                    May not return after leaving
                  </p>
                  <p className="text-xs font-mono">P(return to i | start at i) &lt; 1</p>
                  <p className="text-xs text-gray-600 mt-2">
                    <strong>Example:</strong> Initialization state, temporary failure
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-3">Absorbing State:</h4>
              <div className="p-3 bg-purple-50 rounded">
                <p className="text-xs text-gray-600 mb-2">
                  Once entered, cannot leave (P(i → i) = 1)
                </p>
                <div className="bg-white p-2 rounded mt-2">
                  <svg viewBox="0 0 200 100" className="w-full h-20">
                    <circle cx="100" cy="50" r="30" fill="#a855f7" opacity="0.2" stroke="#a855f7" strokeWidth="2" />
                    <text x="100" y="55" textAnchor="middle" fontSize="14" fill="#333">FAILED</text>
                    <path d="M 130 30 Q 150 20 130 50" stroke="#a855f7" strokeWidth="2" fill="none" markerEnd="url(#absorb-arrow)" />
                    <defs>
                      <marker id="absorb-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#a855f7" />
                      </marker>
                    </defs>
                    <text x="155" y="25" fontSize="10" fill="#666">P = 1</text>
                  </svg>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  <strong>Example:</strong> Permanent system failure, completed transaction
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-3">Periodic vs Aperiodic:</h4>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded">
                  <div className="font-semibold text-green-800 mb-1">Aperiodic State</div>
                  <p className="text-xs text-gray-600 mb-2">
                    Can return to itself at any time (period = 1)
                  </p>
                  <p className="text-xs text-gray-600">
                    <strong>Example:</strong> Server can stay UP for any duration
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded">
                  <div className="font-semibold text-yellow-800 mb-1">Periodic State (period d)</div>
                  <p className="text-xs text-gray-600 mb-2">
                    Can only return in multiples of d steps
                  </p>
                  <p className="text-xs text-gray-600">
                    <strong>Example:</strong> Round-robin scheduler, cyclic patterns
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-orange-800 mb-3">Ergodic Chain:</h4>
              <div className="p-3 bg-orange-50 rounded">
                <p className="text-xs text-gray-600 mb-2">
                  All states are <strong>recurrent</strong>, <strong>aperiodic</strong>, and communicate with each other
                </p>
                <div className="bg-white p-2 rounded mt-2 space-y-1 text-xs">
                  <p><strong>Properties:</strong></p>
                  <p>• Has unique stationary distribution π</p>
                  <p>• Long-run proportions = π regardless of start</p>
                  <p>• Most practical systems are ergodic</p>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  <strong>Example:</strong> Microservice with repair - can reach any state from any other
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Microservice Applications */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4 flex items-center gap-2">
          <Activity size={24} />
          Microservice System States
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-3">Component States:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600">●</span>
                <span><strong>UP/RUNNING:</strong> Service operational</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">●</span>
                <span><strong>DEGRADED:</strong> Partial functionality</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-600">●</span>
                <span><strong>DOWN/FAILED:</strong> Service unavailable</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">●</span>
                <span><strong>REPAIRING:</strong> Under maintenance</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-3">Queue States:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600">●</span>
                <span><strong>State = n:</strong> n requests in queue</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">●</span>
                <span><strong>Transitions:</strong> Arrivals (+1), Departures (-1)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">●</span>
                <span><strong>Birth-Death:</strong> Classic queue model</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-3">User Session States:</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600">●</span>
                <span><strong>BROWSING:</strong> Viewing pages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">●</span>
                <span><strong>CART:</strong> Items selected</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">●</span>
                <span><strong>CHECKOUT:</strong> Payment process</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">●</span>
                <span><strong>COMPLETE:</strong> Transaction done</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Key Properties */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Key Takeaways</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>Markov Property:</strong> Future depends only on present, not past</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>DTMC:</strong> Discrete time steps, transition matrix P</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>CTMC:</strong> Continuous time, transition rates Q</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold">✓</span>
              <span><strong>State Classification:</strong> Recurrent, transient, absorbing, periodic</span>
            </li>
          </ul>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Ergodic:</strong> All states communicate, unique steady-state</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Applications:</strong> Server states, queues, user behavior, reliability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Analysis:</strong> Steady-state probabilities, mean times, availability</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 font-bold">✓</span>
              <span><strong>Power:</strong> Predict long-term behavior, optimize system design</span>
            </li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default MarkovChainsModule;
