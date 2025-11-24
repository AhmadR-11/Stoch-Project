import React, { useState } from 'react';
import { GitBranch, Network } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const ConditionalProbModule = () => {
  // Scenario: Database and Cache availability
  const [pDB, setPDB] = useState(0.95);
  const [pCache, setPCache] = useState(0.98);
  const [pCacheGivenDB, setPCacheGivenDB] = useState(0.99);
  const [pCacheGivenNoDB, setPCacheGivenNoDB] = useState(0.90);

  // Scenario: Error classification
  const [pTimeout, setPTimeout] = useState(0.30);
  const [pNetwork, setPNetwork] = useState(0.25);
  const [pServer, setPServer] = useState(0.45);
  
  const [pErrorGivenTimeout, setPErrorGivenTimeout] = useState(0.70);
  const [pErrorGivenNetwork, setPErrorGivenNetwork] = useState(0.85);
  const [pErrorGivenServer, setPErrorGivenServer] = useState(0.95);

  // Computed: Joint probability
  const pBothAvailable = pDB * pCacheGivenDB;
  const pOnlyDBAvailable = pDB * (1 - pCacheGivenDB);
  const pOnlyCacheAvailable = (1 - pDB) * pCacheGivenNoDB;
  const pNeitherAvailable = (1 - pDB) * (1 - pCacheGivenNoDB);

  // Law of Total Probability: P(Error)
  const pError = 
    pTimeout * pErrorGivenTimeout + 
    pNetwork * pErrorGivenNetwork + 
    pServer * pErrorGivenServer;

  // Bayes' Theorem: P(Timeout|Error)
  const pTimeoutGivenError = (pTimeout * pErrorGivenTimeout) / pError;
  const pNetworkGivenError = (pNetwork * pErrorGivenNetwork) / pError;
  const pServerGivenError = (pServer * pErrorGivenServer) / pError;

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Conditional Probability & Law of Total Probability" 
        icon={GitBranch}
        description="Understanding conditional relationships between events, computing conditional probabilities using Bayes' theorem, and applying the law of total probability for microservice reliability analysis."
      />

      {/* Theory Card */}
      <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4 flex items-center gap-2">
          <Network size={24} />
          Core Concepts
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded">
            <h4 className="font-semibold text-cyan-800 mb-3">Conditional Probability:</h4>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-cyan-50 rounded">
                <div className="font-mono text-center mb-2">P(A|B) = P(A ∩ B) / P(B)</div>
                <p className="text-xs text-gray-600">Probability of A given that B occurred</p>
              </div>
              <div className="space-y-1 text-xs text-gray-700">
                <p>• <strong>Interpretation:</strong> Among all outcomes where B happens, what fraction also has A?</p>
                <p>• <strong>Requires:</strong> P(B) &gt; 0</p>
                <p>• <strong>Example:</strong> P(Cache unavailable | DB unavailable)</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded">
            <h4 className="font-semibold text-blue-800 mb-3">Bayes' Theorem:</h4>
            <div className="space-y-2 text-sm">
              <div className="p-3 bg-blue-50 rounded">
                <div className="font-mono text-center mb-2">P(A|B) = P(B|A)·P(A) / P(B)</div>
                <p className="text-xs text-gray-600">Reverse conditional probabilities</p>
              </div>
              <div className="space-y-1 text-xs text-gray-700">
                <p>• <strong>Use case:</strong> Infer cause from observed effect</p>
                <p>• <strong>Prior:</strong> P(A) - initial belief</p>
                <p>• <strong>Posterior:</strong> P(A|B) - updated belief after observing B</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 bg-white p-4 rounded">
          <h4 className="font-semibold text-purple-800 mb-3">Law of Total Probability:</h4>
          <div className="space-y-2 text-sm">
            <div className="p-3 bg-purple-50 rounded">
              <div className="font-mono text-center mb-2">P(B) = Σ P(B|Aᵢ)·P(Aᵢ)</div>
              <p className="text-xs text-gray-600">Where {'{A₁, A₂, ..., Aₙ}'} partition the sample space</p>
            </div>
            <div className="text-xs text-gray-700">
              <p>• <strong>Purpose:</strong> Calculate probability of event B by conditioning on all possible scenarios</p>
              <p>• <strong>Requirement:</strong> Partition events must be mutually exclusive and exhaustive</p>
              <p>• <strong>Example:</strong> P(Error) = P(Error|Timeout)·P(Timeout) + P(Error|Network)·P(Network) + P(Error|Server)·P(Server)</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Scenario 1: Database and Cache */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4">Scenario 1: Database & Cache Availability</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-green-800 mb-3">Probabilities:</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Database Available): {(pDB * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.5" max="0.99" step="0.01" 
                  value={pDB} 
                  onChange={(e) => setPDB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Cache Available): {(pCache * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.5" max="0.99" step="0.01" 
                  value={pCache} 
                  onChange={(e) => setPCache(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
              </div>
              <div className="pt-3 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Cache | DB Available): {(pCacheGivenDB * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.7" max="1.0" step="0.01" 
                  value={pCacheGivenDB} 
                  onChange={(e) => setPCacheGivenDB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Cache | DB Unavailable): {(pCacheGivenNoDB * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.5" max="0.99" step="0.01" 
                  value={pCacheGivenNoDB} 
                  onChange={(e) => setPCacheGivenNoDB(parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded">
            <h4 className="font-semibold text-gray-800 mb-3">Joint Outcomes:</h4>
            <div className="space-y-2">
              <div className="p-3 bg-green-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">Both Available:</span>
                  <span className="text-xl font-bold text-green-700">{(pBothAvailable * 100).toFixed(2)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">P(DB ∩ Cache) = {pDB.toFixed(3)} × {pCacheGivenDB.toFixed(3)}</div>
              </div>
              <div className="p-3 bg-yellow-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">Only DB Available:</span>
                  <span className="text-xl font-bold text-yellow-700">{(pOnlyDBAvailable * 100).toFixed(2)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">P(DB ∩ Cache') = {pDB.toFixed(3)} × {(1-pCacheGivenDB).toFixed(3)}</div>
              </div>
              <div className="p-3 bg-orange-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">Only Cache Available:</span>
                  <span className="text-xl font-bold text-orange-700">{(pOnlyCacheAvailable * 100).toFixed(2)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">P(DB' ∩ Cache) = {(1-pDB).toFixed(3)} × {pCacheGivenNoDB.toFixed(3)}</div>
              </div>
              <div className="p-3 bg-red-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">Neither Available:</span>
                  <span className="text-xl font-bold text-red-700">{(pNeitherAvailable * 100).toFixed(2)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">P(DB' ∩ Cache') = {(1-pDB).toFixed(3)} × {(1-pCacheGivenNoDB).toFixed(3)}</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t text-xs text-gray-600">
              <p><strong>Verification:</strong> Sum = {((pBothAvailable + pOnlyDBAvailable + pOnlyCacheAvailable + pNeitherAvailable) * 100).toFixed(2)}% ✓</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Scenario 2: Error Classification */}
      <Card className="bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
        <h3 className="text-xl font-bold text-red-900 mb-4">Scenario 2: Error Source Diagnosis (Bayes' Theorem)</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-red-800 mb-3">Prior Probabilities (Cause Distribution):</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Timeout): {(pTimeout * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.1" max="0.6" step="0.05" 
                  value={pTimeout} 
                  onChange={(e) => {
                    const newVal = parseFloat(e.target.value);
                    const remaining = 1 - newVal;
                    const ratio = pNetwork / (pNetwork + pServer);
                    setPTimeout(newVal);
                    setPNetwork(remaining * ratio);
                    setPServer(remaining * (1 - ratio));
                  }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Network): {(pNetwork * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.1" max="0.6" step="0.05" 
                  value={pNetwork} 
                  onChange={(e) => {
                    const newVal = parseFloat(e.target.value);
                    const remaining = 1 - newVal;
                    const ratio = pTimeout / (pTimeout + pServer);
                    setPNetwork(newVal);
                    setPTimeout(remaining * ratio);
                    setPServer(remaining * (1 - ratio));
                  }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  P(Server): {(pServer * 100).toFixed(1)}%
                </label>
                <input 
                  type="range" min="0.1" max="0.6" step="0.05" 
                  value={pServer} 
                  onChange={(e) => {
                    const newVal = parseFloat(e.target.value);
                    const remaining = 1 - newVal;
                    const ratio = pTimeout / (pTimeout + pNetwork);
                    setPServer(newVal);
                    setPTimeout(remaining * ratio);
                    setPNetwork(remaining * (1 - ratio));
                  }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <h4 className="font-semibold text-red-800 mb-3">Likelihoods P(Error | Cause):</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    P(Error | Timeout): {(pErrorGivenTimeout * 100).toFixed(0)}%
                  </label>
                  <input 
                    type="range" min="0.3" max="1.0" step="0.05" 
                    value={pErrorGivenTimeout} 
                    onChange={(e) => setPErrorGivenTimeout(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    P(Error | Network): {(pErrorGivenNetwork * 100).toFixed(0)}%
                  </label>
                  <input 
                    type="range" min="0.3" max="1.0" step="0.05" 
                    value={pErrorGivenNetwork} 
                    onChange={(e) => setPErrorGivenNetwork(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    P(Error | Server): {(pErrorGivenServer * 100).toFixed(0)}%
                  </label>
                  <input 
                    type="range" min="0.3" max="1.0" step="0.05" 
                    value={pErrorGivenServer} 
                    onChange={(e) => setPErrorGivenServer(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded">
            <h4 className="font-semibold text-gray-800 mb-3">Law of Total Probability:</h4>
            <div className="p-4 bg-orange-50 rounded mb-4">
              <div className="text-sm mb-2">P(Error) = Σ P(Error | Cause) × P(Cause)</div>
              <div className="text-xs text-gray-600 space-y-1 mb-3">
                <div>= {(pErrorGivenTimeout).toFixed(2)} × {(pTimeout).toFixed(2)}</div>
                <div>+ {(pErrorGivenNetwork).toFixed(2)} × {(pNetwork).toFixed(2)}</div>
                <div>+ {(pErrorGivenServer).toFixed(2)} × {(pServer).toFixed(2)}</div>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-orange-700">{(pError * 100).toFixed(2)}%</span>
                <p className="text-xs text-gray-600 mt-1">Overall Error Probability</p>
              </div>
            </div>

            <h4 className="font-semibold text-gray-800 mb-3">Posterior Probabilities (Bayes):</h4>
            <p className="text-xs text-gray-600 mb-3">Given that an error occurred, what caused it?</p>
            <div className="space-y-2">
              <div className="p-3 bg-blue-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">P(Timeout | Error):</span>
                  <span className="text-xl font-bold text-blue-700">{(pTimeoutGivenError * 100).toFixed(1)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">
                  = ({pErrorGivenTimeout.toFixed(2)}×{pTimeout.toFixed(2)}) / {pError.toFixed(3)}
                </div>
              </div>
              <div className="p-3 bg-purple-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">P(Network | Error):</span>
                  <span className="text-xl font-bold text-purple-700">{(pNetworkGivenError * 100).toFixed(1)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">
                  = ({pErrorGivenNetwork.toFixed(2)}×{pNetwork.toFixed(2)}) / {pError.toFixed(3)}
                </div>
              </div>
              <div className="p-3 bg-red-50 rounded">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium">P(Server | Error):</span>
                  <span className="text-xl font-bold text-red-700">{(pServerGivenError * 100).toFixed(1)}%</span>
                </div>
                <div className="text-xs text-gray-600 font-mono">
                  = ({pErrorGivenServer.toFixed(2)}×{pServer.toFixed(2)}) / {pError.toFixed(3)}
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t">
              <div className="text-xs text-gray-600">
                <strong>Most Likely Cause:</strong> {
                  pServerGivenError > pNetworkGivenError && pServerGivenError > pTimeoutGivenError ? 'Server Issue' :
                  pNetworkGivenError > pTimeoutGivenError ? 'Network Issue' : 'Timeout'
                }
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Takeaways */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <h3 className="text-lg font-bold text-indigo-900 mb-4">🎯 Key Takeaways for Microservices</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="p-3 bg-white rounded">
              <h4 className="font-semibold text-indigo-800 mb-1">Conditional Probability:</h4>
              <p className="text-gray-700 text-xs">Model dependent failures: "If DB is down, cache reliability changes"</p>
            </div>
            <div className="p-3 bg-white rounded">
              <h4 className="font-semibold text-blue-800 mb-1">Law of Total Probability:</h4>
              <p className="text-gray-700 text-xs">Calculate overall system reliability by considering all failure modes</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="p-3 bg-white rounded">
              <h4 className="font-semibold text-purple-800 mb-1">Bayes' Theorem:</h4>
              <p className="text-gray-700 text-xs">Diagnose root cause: "Given error log, which component likely failed?"</p>
            </div>
            <div className="p-3 bg-white rounded">
              <h4 className="font-semibold text-pink-800 mb-1">Practical Use:</h4>
              <p className="text-gray-700 text-xs">Alert prioritization, automated diagnostics, SLA predictions</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ConditionalProbModule;
