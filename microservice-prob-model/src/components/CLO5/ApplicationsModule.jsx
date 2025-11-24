import React, { useState } from 'react';
import { TrendingUp, BarChart3, Target } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ApplicationsModule = () => {
  // Queue analysis parameters
  const [arrivalRate, setArrivalRate] = useState(10); // requests/min
  const [serviceRate, setServiceRate] = useState(15); // requests/min
  const [targetResponseTime, setTargetResponseTime] = useState(1); // minutes
  const [slaTarget, setSlaTarget] = useState(0.95); // 95% availability

  // Calculate M/M/1 metrics
  const rho = arrivalRate / serviceRate;
  const L = rho >= 1 ? null : rho / (1 - rho);
  const W = L !== null ? L / arrivalRate : null;
  const Lq = L !== null ? (rho * rho) / (1 - rho) : null;
  const Wq = Lq !== null ? Lq / arrivalRate : null;

  // Probability of exceeding target response time (exponential service)
  const probExceedTarget = W !== null ? Math.exp(-serviceRate * (1 - rho) * targetResponseTime) : null;

  // Capacity planning
  const [currentCapacity, setCurrentCapacity] = useState(100);
  const [growthRate, setGrowthRate] = useState(0.1); // 10% per month
  const [planningHorizon, setPlanningHorizon] = useState(12); // months

  const projectedCapacities = Array.from({ length: planningHorizon + 1 }, (_unused, t) => ({
    month: t,
    required: currentCapacity * Math.pow(1 + growthRate, t),
    current: currentCapacity
  }));

  // SLA prediction
  const [componentFailureRates, setComponentFailureRates] = useState([0.01, 0.015, 0.02]); // failures/hour
  const [componentRepairRates, setComponentRepairRates] = useState([0.5, 0.4, 0.6]); // repairs/hour

  const componentAvailabilities = componentFailureRates.map((lambda, i) => {
    const mu = componentRepairRates[i];
    const mttf = 1 / lambda;
    const mttr = 1 / mu;
    return mttf / (mttf + mttr);
  });

  const systemAvailability = componentAvailabilities.reduce((acc, a) => acc * a, 1);

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Real-World Applications" 
        icon={TrendingUp}
        description="Apply Markov chain analysis to practical microservice problems: queue length optimization, capacity planning with growth projections, and SLA prediction using steady-state probabilities."
      />

      {/* Queue Analysis */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
          <BarChart3 size={24} />
          Queue Length Analysis & Optimization
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">System Parameters:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Arrival Rate (λ): {arrivalRate} req/min
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={arrivalRate}
                  onChange={(e) => setArrivalRate(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Service Rate (μ): {serviceRate} req/min
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="0.5"
                  value={serviceRate}
                  onChange={(e) => setServiceRate(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <div className="flex justify-between text-sm mb-2">
                  <span>Utilization (ρ):</span>
                  <span className={`font-bold ${rho >= 1 ? 'text-red-600' : rho > 0.8 ? 'text-yellow-600' : 'text-green-600'}`}>
                    {rho.toFixed(3)} {rho >= 1 ? '⚠️' : '✓'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`h-full ${rho >= 1 ? 'bg-red-500' : rho > 0.8 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(rho * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <h5 className="font-semibold text-blue-800 mb-2 text-sm">Microservice Example:</h5>
                <p className="text-xs text-gray-700">
                  <strong>API Gateway Queue:</strong><br />
                  • λ = {arrivalRate} requests arriving per minute<br />
                  • μ = {serviceRate} requests processed per minute<br />
                  • Requests wait in queue if server busy
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Performance Metrics:</h4>
            {L !== null ? (
              <div className="space-y-3">
                <div className="p-2 bg-purple-50 rounded">
                  <div className="flex justify-between text-sm">
                    <span>L (Mean queue length):</span>
                    <span className="font-mono font-bold">{L.toFixed(2)} requests</span>
                  </div>
                </div>

                <div className="p-2 bg-green-50 rounded">
                  <div className="flex justify-between text-sm">
                    <span>W (Mean response time):</span>
                    <span className="font-mono font-bold">{W.toFixed(3)} min</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    = {(W * 60).toFixed(1)} seconds
                  </div>
                </div>

                <div className="p-2 bg-blue-50 rounded">
                  <div className="flex justify-between text-sm">
                    <span>Lq (Mean waiting queue):</span>
                    <span className="font-mono font-bold">{Lq.toFixed(2)} requests</span>
                  </div>
                </div>

                <div className="p-2 bg-yellow-50 rounded">
                  <div className="flex justify-between text-sm">
                    <span>Wq (Mean wait time):</span>
                    <span className="font-mono font-bold">{Wq.toFixed(3)} min</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    = {(Wq * 60).toFixed(1)} seconds
                  </div>
                </div>

                <div className="bg-orange-50 p-3 rounded">
                  <h5 className="font-semibold text-orange-800 mb-2 text-sm">Little's Law Verification:</h5>
                  <div className="space-y-1 text-xs">
                    <div className="font-mono">L = λW = {arrivalRate} × {W.toFixed(3)} = {(arrivalRate * W).toFixed(2)} ✓</div>
                    <div className="font-mono">Lq = λWq = {arrivalRate} × {Wq.toFixed(3)} = {(arrivalRate * Wq).toFixed(2)} ✓</div>
                  </div>
                </div>

                <div className="bg-red-50 p-3 rounded">
                  <h5 className="font-semibold text-red-800 mb-2 text-sm">Optimization Recommendations:</h5>
                  {rho > 0.9 && (
                    <p className="text-xs text-red-700">
                      ⚠️ High utilization! Consider adding more servers or increasing service rate.
                    </p>
                  )}
                  {L > 10 && (
                    <p className="text-xs text-red-700">
                      ⚠️ Long queue! Users experiencing significant delays.
                    </p>
                  )}
                  {W > 1 && (
                    <p className="text-xs text-red-700">
                      ⚠️ High response time! May violate SLA targets.
                    </p>
                  )}
                  {rho < 0.5 && (
                    <p className="text-xs text-green-700">
                      ✓ Low utilization - system has spare capacity.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-red-50 p-4 rounded text-center">
                <p className="text-red-800 font-semibold">Unstable System!</p>
                <p className="text-sm text-red-700 mt-2">
                  Arrivals exceed service capacity. Queue grows indefinitely.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Response Time SLA */}
        {W !== null && (
          <div className="mt-6 bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Response Time SLA Analysis:</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Response Time: {targetResponseTime} minutes
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="3"
                    step="0.1"
                    value={targetResponseTime}
                    onChange={(e) => setTargetResponseTime(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="bg-purple-50 p-3 rounded">
                  <div className="font-semibold text-purple-800 mb-1">Probability Calculation:</div>
                  <div className="text-xs font-mono space-y-1">
                    <div>P(Response Time &gt; {targetResponseTime} min)</div>
                    <div>= e^(-μ(1-ρ)t)</div>
                    <div>= e^(-{serviceRate}×{(1-rho).toFixed(3)}×{targetResponseTime})</div>
                    <div>= <strong>{probExceedTarget.toFixed(4)}</strong></div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded">
                  <div className="font-semibold text-blue-800 mb-2">SLA Compliance:</div>
                  <div className="text-2xl font-mono font-bold mb-1">
                    {((1 - probExceedTarget) * 100).toFixed(2)}%
                  </div>
                  <p className="text-xs text-gray-600">
                    Probability of meeting {targetResponseTime}-minute SLA
                  </p>
                </div>

                <div className={`p-3 rounded ${(1 - probExceedTarget) >= 0.95 ? 'bg-green-50' : 'bg-red-50'}`}>
                  <div className={`font-semibold ${(1 - probExceedTarget) >= 0.95 ? 'text-green-800' : 'text-red-800'} mb-1`}>
                    {(1 - probExceedTarget) >= 0.95 ? '✓ SLA Target Met' : '✗ SLA Target Missed'}
                  </div>
                  <p className="text-xs">
                    {(1 - probExceedTarget) >= 0.95 
                      ? `System meets 95% target with ${((1 - probExceedTarget) * 100).toFixed(2)}% compliance.`
                      : `Need to reduce arrival rate or increase service capacity.`
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Capacity Planning */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
          <TrendingUp size={24} />
          Capacity Planning with Growth Projections
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Growth Parameters:</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Capacity: {currentCapacity} req/sec
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={currentCapacity}
                  onChange={(e) => setCurrentCapacity(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Growth Rate: {(growthRate * 100).toFixed(1)}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="0.3"
                  step="0.01"
                  value={growthRate}
                  onChange={(e) => setGrowthRate(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Planning Horizon: {planningHorizon} months
                </label>
                <input
                  type="range"
                  min="3"
                  max="24"
                  step="1"
                  value={planningHorizon}
                  onChange={(e) => setPlanningHorizon(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="bg-gray-50 p-3 rounded">
                <div className="font-semibold text-gray-800 mb-2">Growth Model:</div>
                <div className="text-xs font-mono space-y-1">
                  <div>C(t) = C₀ × (1 + r)^t</div>
                  <div>C₀ = {currentCapacity} req/sec</div>
                  <div>r = {(growthRate * 100).toFixed(1)}% per month</div>
                  <div>t = months from now</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Capacity Projection:</h4>
            <div className="space-y-3">
              <div className="h-48 bg-gray-50 rounded p-2">
                <svg viewBox="0 0 400 180" className="w-full h-full">
                  {/* Current capacity line */}
                  <line x1="30" y1="150" x2="370" y2="150" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
                  
                  {/* Growth curve */}
                  <path
                    d={`M 30 150 ${projectedCapacities.map((p, i) => {
                      const x = 30 + (i / planningHorizon) * 340;
                      const maxRequired = Math.max(...projectedCapacities.map(p => p.required));
                      const y = 150 - ((p.required - currentCapacity) / (maxRequired - currentCapacity)) * 130;
                      return `L ${x} ${y}`;
                    }).join(' ')}`}
                    stroke="#9333ea"
                    strokeWidth="3"
                    fill="none"
                  />
                  
                  {/* Axes */}
                  <line x1="30" y1="150" x2="370" y2="150" stroke="#333" strokeWidth="1" />
                  <line x1="30" y1="150" x2="30" y2="20" stroke="#333" strokeWidth="1" />
                  
                  {/* Labels */}
                  <text x="200" y="175" textAnchor="middle" fontSize="11" fill="#666">Months</text>
                  <text x="15" y="90" fontSize="11" fill="#666" transform="rotate(-90 15 90)">Capacity</text>
                  
                  {/* Legend */}
                  <line x1="280" y1="35" x2="310" y2="35" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
                  <text x="315" y="40" fontSize="10" fill="#666">Current</text>
                  <line x1="280" y1="50" x2="310" y2="50" stroke="#9333ea" strokeWidth="3" />
                  <text x="315" y="55" fontSize="10" fill="#666">Required</text>
                </svg>
              </div>

              <div className="max-h-40 overflow-y-auto">
                <table className="w-full text-xs border-collapse">
                  <thead className="sticky top-0 bg-gray-100">
                    <tr>
                      <th className="border p-1">Month</th>
                      <th className="border p-1">Required</th>
                      <th className="border p-1">Gap</th>
                      <th className="border p-1">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projectedCapacities.filter((_, i) => i % Math.max(1, Math.floor(planningHorizon / 12)) === 0).map((p) => (
                      <tr key={p.month}>
                        <td className="border p-1 text-center">{p.month}</td>
                        <td className="border p-1 text-center font-mono">{Math.round(p.required)}</td>
                        <td className="border p-1 text-center font-mono">
                          {p.required > p.current ? '+' : ''}{Math.round(p.required - p.current)}
                        </td>
                        <td className="border p-1 text-center">
                          {p.required > p.current 
                            ? <span className="text-red-600">⚠️</span>
                            : <span className="text-green-600">✓</span>
                          }
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-orange-50 p-3 rounded">
                <div className="font-semibold text-orange-800 mb-1">Key Findings:</div>
                <div className="text-xs space-y-1">
                  <div>
                    At month {planningHorizon}: Need{' '}
                    <strong>{Math.round(projectedCapacities[planningHorizon].required)} req/sec</strong>
                  </div>
                  <div>
                    Growth: <strong>+{((projectedCapacities[planningHorizon].required / currentCapacity - 1) * 100).toFixed(1)}%</strong>
                  </div>
                  <div>
                    Additional capacity required:{' '}
                    <strong>{Math.round(projectedCapacities[planningHorizon].required - currentCapacity)} req/sec</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* SLA Prediction */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <Target size={24} />
          SLA Prediction Using Steady-State Probabilities
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Component Reliability:</h4>
            <div className="space-y-4">
              {componentFailureRates.map((lambda, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded">
                  <h5 className="font-semibold text-sm text-gray-800 mb-2">
                    Component {i + 1}: {['API Gateway', 'Auth Service', 'Database'][i]}
                  </h5>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-xs text-gray-700 mb-1">
                        Failure Rate (λ): {lambda} /hour
                      </label>
                      <input
                        type="range"
                        min="0.001"
                        max="0.05"
                        step="0.001"
                        value={lambda}
                        onChange={(e) => {
                          const newRates = [...componentFailureRates];
                          newRates[i] = parseFloat(e.target.value);
                          setComponentFailureRates(newRates);
                        }}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-700 mb-1">
                        Repair Rate (μ): {componentRepairRates[i]} /hour
                      </label>
                      <input
                        type="range"
                        min="0.1"
                        max="1"
                        step="0.05"
                        value={componentRepairRates[i]}
                        onChange={(e) => {
                          const newRates = [...componentRepairRates];
                          newRates[i] = parseFloat(e.target.value);
                          setComponentRepairRates(newRates);
                        }}
                        className="w-full"
                      />
                    </div>
                    <div className="flex justify-between text-xs p-2 bg-blue-50 rounded">
                      <span>Availability:</span>
                      <span className="font-mono font-bold">
                        {(componentAvailabilities[i] * 100).toFixed(3)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">System-Level SLA:</h4>
            <div className="space-y-3">
              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-2">Series System Model:</div>
                <p className="text-xs text-gray-700 mb-2">
                  Request path: Client → API Gateway → Auth → Database
                </p>
                <div className="text-xs font-mono space-y-1">
                  <div>A_system = ∏ A_i</div>
                  <div>= {componentAvailabilities.map(a => a.toFixed(4)).join(' × ')}</div>
                  <div>= <strong>{systemAvailability.toFixed(6)}</strong></div>
                </div>
              </div>

              <div className="p-3 bg-blue-50 rounded">
                <div className="font-semibold text-blue-800 mb-2">Individual Availabilities:</div>
                <div className="space-y-1">
                  {componentAvailabilities.map((a, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span>{['API Gateway', 'Auth Service', 'Database'][i]}:</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div className="bg-blue-500 h-full" style={{ width: `${a * 100}%` }} />
                        </div>
                        <span className="font-mono text-xs w-16 text-right">
                          {(a * 100).toFixed(3)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded">
                <div className="font-semibold text-green-800 mb-2 text-center">
                  System Availability
                </div>
                <div className="text-4xl font-mono font-bold text-center mb-2">
                  {(systemAvailability * 100).toFixed(4)}%
                </div>
                <div className="text-center text-xs text-gray-600">
                  Steady-state probability system is operational
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  SLA Target: {(slaTarget * 100).toFixed(1)}%
                </label>
                <input
                  type="range"
                  min="0.9"
                  max="0.999"
                  step="0.001"
                  value={slaTarget}
                  onChange={(e) => setSlaTarget(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className={`p-3 rounded ${systemAvailability >= slaTarget ? 'bg-green-100' : 'bg-red-100'}`}>
                <div className={`font-semibold ${systemAvailability >= slaTarget ? 'text-green-800' : 'text-red-800'} mb-1`}>
                  {systemAvailability >= slaTarget ? '✓ SLA Target Achieved' : '✗ SLA Target Not Met'}
                </div>
                <p className="text-xs">
                  {systemAvailability >= slaTarget
                    ? `System exceeds ${(slaTarget * 100).toFixed(1)}% target by ${((systemAvailability - slaTarget) * 100).toFixed(3)}%`
                    : `Need to improve component reliability by ${((slaTarget - systemAvailability) / systemAvailability * 100).toFixed(2)}%`
                  }
                </p>
              </div>

              <div className="bg-yellow-50 p-3 rounded">
                <div className="font-semibold text-yellow-800 mb-2">Downtime Estimate:</div>
                <div className="text-xs space-y-1">
                  <div>Per day: <strong>{((1 - systemAvailability) * 24 * 60).toFixed(2)} minutes</strong></div>
                  <div>Per month: <strong>{((1 - systemAvailability) * 30 * 24 * 60).toFixed(1)} minutes</strong></div>
                  <div>Per year: <strong>{((1 - systemAvailability) * 365 * 24).toFixed(2)} hours</strong></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Applications */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Application Summary</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-blue-50 rounded">
            <div className="font-semibold text-blue-800 mb-2">Queue Analysis:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Optimize queue lengths (L, Lq)</li>
              <li>• Minimize response times (W, Wq)</li>
              <li>• Set service capacity targets</li>
              <li>• Predict SLA compliance</li>
            </ul>
          </div>
          <div className="p-3 bg-purple-50 rounded">
            <div className="font-semibold text-purple-800 mb-2">Capacity Planning:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Project future demand</li>
              <li>• Plan infrastructure scaling</li>
              <li>• Budget for growth</li>
              <li>• Avoid over/under-provisioning</li>
            </ul>
          </div>
          <div className="p-3 bg-green-50 rounded">
            <div className="font-semibold text-green-800 mb-2">SLA Design:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Calculate system availability</li>
              <li>• Identify weak components</li>
              <li>• Set realistic SLA targets</li>
              <li>• Estimate downtime costs</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ApplicationsModule;
