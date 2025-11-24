import React, { useState } from 'react';
import { Shield, AlertTriangle, Wrench } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ReliabilityModelingModule = () => {
  // System states: UP, DEGRADED, DOWN
  const [failureRate, setFailureRate] = useState(0.01); // λ (failures per hour)
  const [repairRate, setRepairRate] = useState(0.5); // μ (repairs per hour)
  const [degradationRate, setDegradationRate] = useState(0.05);
  const [recoveryRate, setRecoveryRate] = useState(0.2);
  
  // 3-state system: UP(0), DEGRADED(1), DOWN(2)
  const [numComponents, setNumComponents] = useState(3);
  const [componentAvailability, setComponentAvailability] = useState(0.95);

  // Calculate steady-state for 3-state system
  const calculateThreeStateReliability = () => {
    // Generator matrix Q for UP, DEGRADED, DOWN
    // UP: can go to DEGRADED (degradationRate) or DOWN (failureRate)
    // DEGRADED: can go to UP (recoveryRate) or DOWN (failureRate)
    // DOWN: can go to UP (repairRate)
    // Rates: q01=degradationRate, q02=failureRate, q10=recoveryRate, q12=failureRate, q20=repairRate
    
    // Solve π Q = 0 with π₀ + π₁ + π₂ = 1
    // Using balance equations
    const denominator = repairRate * recoveryRate + repairRate * (failureRate + degradationRate) + recoveryRate * failureRate + degradationRate * failureRate;
    
    const pi0 = (repairRate * recoveryRate) / denominator;
    const pi1 = (repairRate * degradationRate) / denominator;
    const pi2 = (recoveryRate * failureRate + degradationRate * failureRate) / denominator;
    
    return { pi0, pi1, pi2 };
  };

  // Calculate MTTF and MTTR for 2-state system
  const calculateMTTFMTTR = () => {
    const MTTF = 1 / failureRate; // Mean time to failure
    const MTTR = 1 / repairRate; // Mean time to repair
    const availability = MTTF / (MTTF + MTTR);
    
    return { MTTF, MTTR, availability };
  };

  // Series system reliability
  const seriesReliability = Math.pow(componentAvailability, numComponents);
  
  // Parallel system reliability (all must fail)
  const parallelReliability = 1 - Math.pow(1 - componentAvailability, numComponents);

  const threeState = calculateThreeStateReliability();
  const twoState = calculateMTTFMTTR();

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Microservice Reliability Modeling" 
        icon={Shield}
        description="Model microservice component failures and repairs as Markov states. Calculate availability, MTTF, MTTR, and analyze multi-component system architectures (series, parallel, k-out-of-n)."
      />

      {/* Two-State Model (UP/DOWN) */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <Shield size={24} />
          Two-State Model: UP ↔ DOWN
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Parameters:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Failure Rate (λ): {failureRate} failures/hour
                </label>
                <input
                  type="range"
                  min="0.001"
                  max="0.1"
                  step="0.001"
                  value={failureRate}
                  onChange={(e) => setFailureRate(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-600 mt-1">
                  Rate at which working component fails
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Repair Rate (μ): {repairRate} repairs/hour
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="2"
                  step="0.1"
                  value={repairRate}
                  onChange={(e) => setRepairRate(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-600 mt-1">
                  Rate at which failed component is repaired
                </p>
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <svg viewBox="0 0 400 150" className="w-full">
                  {/* UP state */}
                  <circle cx="100" cy="75" r="40" fill="#10b981" opacity="0.2" stroke="#10b981" strokeWidth="3" />
                  <text x="100" y="80" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">UP</text>
                  
                  {/* DOWN state */}
                  <circle cx="300" cy="75" r="40" fill="#ef4444" opacity="0.2" stroke="#ef4444" strokeWidth="3" />
                  <text x="300" y="80" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#333">DOWN</text>
                  
                  {/* Failure arrow */}
                  <line x1="140" y1="65" x2="260" y2="65" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-fail)" />
                  <text x="200" y="55" textAnchor="middle" fontSize="12" fill="#ef4444">λ = {failureRate}</text>
                  
                  {/* Repair arrow */}
                  <line x1="260" y1="85" x2="140" y2="85" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-repair)" />
                  <text x="200" y="105" textAnchor="middle" fontSize="12" fill="#10b981">μ = {repairRate}</text>

                  <defs>
                    <marker id="arrow-fail" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                    </marker>
                    <marker id="arrow-repair" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Reliability Metrics:</h4>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded">
                <div className="font-semibold text-blue-800 mb-1">MTTF (Mean Time To Failure):</div>
                <div className="text-2xl font-mono font-bold">{twoState.MTTF.toFixed(2)} hours</div>
                <div className="text-xs text-gray-600 mt-1">
                  1/λ = Expected time in UP state before failure
                </div>
              </div>

              <div className="p-3 bg-purple-50 rounded">
                <div className="font-semibold text-purple-800 mb-1">MTTR (Mean Time To Repair):</div>
                <div className="text-2xl font-mono font-bold">{twoState.MTTR.toFixed(2)} hours</div>
                <div className="text-xs text-gray-600 mt-1">
                  1/μ = Expected time in DOWN state before repair
                </div>
              </div>

              <div className="p-3 bg-green-50 rounded">
                <div className="font-semibold text-green-800 mb-1">Steady-State Availability:</div>
                <div className="text-2xl font-mono font-bold">{(twoState.availability * 100).toFixed(3)}%</div>
                <div className="text-xs text-gray-600 mt-1">
                  MTTF / (MTTF + MTTR) = Long-run uptime proportion
                </div>
              </div>

              <div className="bg-yellow-50 p-3 rounded">
                <div className="font-semibold text-yellow-800 mb-2">Interpretation:</div>
                <p className="text-xs text-gray-700">
                  Over 1000 hours, service is expected to be available for approximately{' '}
                  <strong>{(twoState.availability * 1000).toFixed(1)} hours</strong>.
                </p>
              </div>

              <div className="bg-orange-50 p-3 rounded">
                <div className="font-semibold text-orange-800 mb-2">Cycle Analysis:</div>
                <div className="text-xs space-y-1">
                  <div>Mean Cycle Time: {(twoState.MTTF + twoState.MTTR).toFixed(2)} hours</div>
                  <div>Cycles per year: {(8760 / (twoState.MTTF + twoState.MTTR)).toFixed(1)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Three-State Model */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
          <AlertTriangle size={24} />
          Three-State Model: UP ↔ DEGRADED ↔ DOWN
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Additional Parameters:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Degradation Rate: {degradationRate}/hour
                </label>
                <input
                  type="range"
                  min="0.01"
                  max="0.2"
                  step="0.01"
                  value={degradationRate}
                  onChange={(e) => setDegradationRate(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-600 mt-1">
                  UP → DEGRADED transition rate
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recovery Rate: {recoveryRate}/hour
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={recoveryRate}
                  onChange={(e) => setRecoveryRate(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-600 mt-1">
                  DEGRADED → UP transition rate
                </p>
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <svg viewBox="0 0 400 250" className="w-full">
                  {/* UP state */}
                  <circle cx="200" cy="50" r="35" fill="#10b981" opacity="0.2" stroke="#10b981" strokeWidth="3" />
                  <text x="200" y="55" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">UP</text>
                  
                  {/* DEGRADED state */}
                  <circle cx="100" cy="180" r="35" fill="#f59e0b" opacity="0.2" stroke="#f59e0b" strokeWidth="3" />
                  <text x="100" y="182" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#333">DEGRADED</text>
                  
                  {/* DOWN state */}
                  <circle cx="300" cy="180" r="35" fill="#ef4444" opacity="0.2" stroke="#ef4444" strokeWidth="3" />
                  <text x="300" y="185" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#333">DOWN</text>
                  
                  {/* UP to DEGRADED */}
                  <line x1="175" y1="75" x2="125" y2="150" stroke="#f59e0b" strokeWidth="2" markerEnd="url(#arrow-degrade)" />
                  <text x="140" y="100" fontSize="9" fill="#f59e0b">λd={degradationRate.toFixed(2)}</text>
                  
                  {/* DEGRADED to UP */}
                  <line x1="125" y1="155" x2="175" y2="80" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-recover)" />
                  <text x="160" y="125" fontSize="9" fill="#10b981">r={recoveryRate.toFixed(2)}</text>
                  
                  {/* UP to DOWN */}
                  <line x1="230" y1="65" x2="275" y2="155" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-fail2)" />
                  <text x="260" y="100" fontSize="9" fill="#ef4444">λf={failureRate.toFixed(3)}</text>
                  
                  {/* DOWN to UP */}
                  <line x1="275" y1="160" x2="230" y2="70" stroke="#10b981" strokeWidth="2" markerEnd="url(#arrow-repair2)" />
                  <text x="245" y="125" fontSize="9" fill="#10b981">μ={repairRate.toFixed(2)}</text>
                  
                  {/* DEGRADED to DOWN */}
                  <line x1="135" y1="180" x2="265" y2="180" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow-fail3)" />
                  <text x="200" y="175" fontSize="9" fill="#ef4444">λf={failureRate.toFixed(3)}</text>

                  <defs>
                    <marker id="arrow-degrade" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#f59e0b" />
                    </marker>
                    <marker id="arrow-recover" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                    </marker>
                    <marker id="arrow-fail2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                    </marker>
                    <marker id="arrow-repair2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#10b981" />
                    </marker>
                    <marker id="arrow-fail3" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="#ef4444" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Steady-State Probabilities:</h4>
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="font-semibold text-green-800">π(UP):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-5 overflow-hidden">
                      <div className="bg-green-500 h-full" style={{ width: `${threeState.pi0 * 100}%` }} />
                    </div>
                    <span className="font-mono font-bold w-16 text-right">{(threeState.pi0 * 100).toFixed(2)}%</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                  <span className="font-semibold text-yellow-800">π(DEGRADED):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-5 overflow-hidden">
                      <div className="bg-yellow-500 h-full" style={{ width: `${threeState.pi1 * 100}%` }} />
                    </div>
                    <span className="font-mono font-bold w-16 text-right">{(threeState.pi1 * 100).toFixed(2)}%</span>
                  </div>
                </div>

                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span className="font-semibold text-red-800">π(DOWN):</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 bg-gray-200 rounded-full h-5 overflow-hidden">
                      <div className="bg-red-500 h-full" style={{ width: `${threeState.pi2 * 100}%` }} />
                    </div>
                    <span className="font-mono font-bold w-16 text-right">{(threeState.pi2 * 100).toFixed(2)}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <div className="font-semibold text-blue-800 mb-2">Partial Availability:</div>
                <div className="text-sm">
                  Full Service: <strong>{(threeState.pi0 * 100).toFixed(2)}%</strong><br />
                  Degraded Service: <strong>{(threeState.pi1 * 100).toFixed(2)}%</strong><br />
                  Combined Available: <strong>{((threeState.pi0 + threeState.pi1) * 100).toFixed(2)}%</strong>
                </div>
              </div>

              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-2">Microservice Example:</div>
                <p className="text-xs text-gray-700">
                  API Gateway with cache: <strong>UP</strong> = cache hit, <strong>DEGRADED</strong> = cache miss (slower), 
                  <strong>DOWN</strong> = service unavailable.
                </p>
              </div>

              <div className="bg-gray-100 p-2 rounded text-xs">
                <strong>Verification:</strong> Σπᵢ = {(threeState.pi0 + threeState.pi1 + threeState.pi2).toFixed(4)}
                {Math.abs(threeState.pi0 + threeState.pi1 + threeState.pi2 - 1) < 0.001 ? ' ✅' : ' ⚠️'}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Multi-Component Systems */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
          <Wrench size={24} />
          Multi-Component System Architectures
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Configuration:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Components: {numComponents}
                </label>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="1"
                  value={numComponents}
                  onChange={(e) => setNumComponents(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Component Availability: {(componentAvailability * 100).toFixed(1)}%
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="0.999"
                  step="0.001"
                  value={componentAvailability}
                  onChange={(e) => setComponentAvailability(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Series Configuration:</h5>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {Array.from({ length: Math.min(numComponents, 6) }, (_, i) => (
                    <React.Fragment key={i}>
                      <div className="w-12 h-8 border-2 border-blue-600 rounded bg-blue-100 flex items-center justify-center text-xs">
                        C{i + 1}
                      </div>
                      {i < Math.min(numComponents, 6) - 1 && <span>→</span>}
                    </React.Fragment>
                  ))}
                  {numComponents > 6 && <span className="text-xs text-gray-600">...C{numComponents}</span>}
                </div>
                <p className="text-xs text-gray-600">All components must work (weakest link)</p>
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <h5 className="font-semibold text-gray-800 mb-2 text-sm">Parallel Configuration:</h5>
                <div className="flex flex-col items-center justify-center gap-1 mb-2">
                  {Array.from({ length: Math.min(numComponents, 4) }, (_, i) => (
                    <div key={i} className="w-12 h-6 border-2 border-green-600 rounded bg-green-100 flex items-center justify-center text-xs">
                      C{i + 1}
                    </div>
                  ))}
                  {numComponents > 4 && <span className="text-xs text-gray-600">...C{numComponents}</span>}
                </div>
                <p className="text-xs text-gray-600">At least one must work (redundancy)</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">System Reliability:</h4>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded">
                <div className="font-semibold text-blue-800 mb-2">Series System:</div>
                <div className="text-xl font-mono font-bold mb-1">{(seriesReliability * 100).toFixed(3)}%</div>
                <div className="text-xs text-gray-600 mb-2">
                  R_series = ∏Rᵢ = ({componentAvailability.toFixed(3)})^{numComponents}
                </div>
                <p className="text-xs text-gray-700">
                  <strong>Example:</strong> Load balancer → API Gateway → Auth Service → Database
                  <br />All must be UP for request to succeed.
                </p>
              </div>

              <div className="p-3 bg-green-50 rounded">
                <div className="font-semibold text-green-800 mb-2">Parallel System:</div>
                <div className="text-xl font-mono font-bold mb-1">{(parallelReliability * 100).toFixed(5)}%</div>
                <div className="text-xs text-gray-600 mb-2">
                  R_parallel = 1 - ∏(1-Rᵢ) = 1 - ({(1-componentAvailability).toFixed(3)})^{numComponents}
                </div>
                <p className="text-xs text-gray-700">
                  <strong>Example:</strong> {numComponents} replica database servers
                  <br />Request succeeds if ANY replica is UP.
                </p>
              </div>

              <div className="p-3 bg-purple-50 rounded">
                <div className="font-semibold text-purple-800 mb-2">Comparison:</div>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Series Improvement Factor:</span>
                    <span className="font-mono">{(seriesReliability / componentAvailability).toFixed(3)}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Parallel Improvement Factor:</span>
                    <span className="font-mono">{(parallelReliability / componentAvailability).toFixed(3)}x</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-yellow-50 rounded">
                <div className="font-semibold text-yellow-800 mb-2">k-out-of-n System:</div>
                <p className="text-xs text-gray-700 mb-2">
                  At least k out of n components must work
                </p>
                <div className="text-xs space-y-1">
                  <div>• k=n: Series system</div>
                  <div>• k=1: Parallel system</div>
                  <div>• 1&lt;k&lt;n: Hybrid (e.g., 2-out-of-3 voting)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Reliability Metrics Summary</h3>
        <div className="grid md:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-blue-50 rounded">
            <div className="font-semibold text-blue-800 mb-2">Availability (A):</div>
            <div className="font-mono text-xs">A = MTTF/(MTTF+MTTR)</div>
            <p className="text-xs text-gray-600 mt-1">Long-run uptime %</p>
          </div>
          <div className="p-3 bg-purple-50 rounded">
            <div className="font-semibold text-purple-800 mb-2">MTTF:</div>
            <div className="font-mono text-xs">1/λ</div>
            <p className="text-xs text-gray-600 mt-1">Expected time to fail</p>
          </div>
          <div className="p-3 bg-green-50 rounded">
            <div className="font-semibold text-green-800 mb-2">MTTR:</div>
            <div className="font-mono text-xs">1/μ</div>
            <p className="text-xs text-gray-600 mt-1">Expected repair time</p>
          </div>
          <div className="p-3 bg-orange-50 rounded">
            <div className="font-semibold text-orange-800 mb-2">System Types:</div>
            <p className="text-xs text-gray-600">Series, Parallel, k-out-of-n</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ReliabilityModelingModule;
