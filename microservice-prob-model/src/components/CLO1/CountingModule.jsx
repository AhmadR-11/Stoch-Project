import React, { useState } from 'react';
import { Users, Server, GitMerge, Plus, Trash2 } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const CountingModule = () => {
  // Scenario 1: User Arrival Sequences (Permutations)
  const [requestTypes, setRequestTypes] = useState(['Login', 'Search', 'Checkout']);
  const [newRequestType, setNewRequestType] = useState('');

  // Scenario 2: Component Failure Combinations
  const [microservices, setMicroservices] = useState(['Authentication', 'Payment', 'Inventory', 'Notification']);
  const [newMicroservice, setNewMicroservice] = useState('');
  const [failureCount, setFailureCount] = useState(2);

  // Scenario 3: Application Paths (Enumeration)
  const [pathSteps, _setPathSteps] = useState([
    { step: 'Homepage', branches: ['Login Page', 'Browse Products'] },
    { step: 'Login Page', branches: ['Dashboard'] },
    { step: 'Browse Products', branches: ['Product Detail'] },
    { step: 'Dashboard', branches: ['Account Settings', 'Order History'] },
    { step: 'Product Detail', branches: ['Add to Cart', 'Back'] },
    { step: 'Account Settings', branches: [] },
    { step: 'Order History', branches: [] },
    { step: 'Add to Cart', branches: ['Checkout'] },
    { step: 'Checkout', branches: ['Payment Success', 'Payment Failed'] },
    { step: 'Payment Success', branches: [] },
    { step: 'Payment Failed', branches: [] },
    { step: 'Back', branches: [] }
  ]);
  const [conversionRate, setConversionRate] = useState(0.15);

  // Helper functions
  const factorial = (n) => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const combination = (n, k) => {
    if (k > n || k < 0) return 0;
    return factorial(n) / (factorial(k) * factorial(n - k));
  };

  const generatePermutations = (arr) => {
    if (arr.length === 0) return [[]];
    if (arr.length === 1) return [arr];
    
    const result = [];
    for (let i = 0; i < arr.length; i++) {
      const current = arr[i];
      const remaining = arr.slice(0, i).concat(arr.slice(i + 1));
      const remainingPerms = generatePermutations(remaining);
      for (const perm of remainingPerms) {
        result.push([current, ...perm]);
      }
    }
    return result;
  };

  const generateCombinations = (arr, k) => {
    if (k === 0) return [[]];
    if (arr.length === 0) return [];
    
    const [first, ...rest] = arr;
    const withFirst = generateCombinations(rest, k - 1).map(combo => [first, ...combo]);
    const withoutFirst = generateCombinations(rest, k);
    
    return [...withFirst, ...withoutFirst];
  };

  const generatePaths = (currentStep, visited = new Set()) => {
    const stepData = pathSteps.find(s => s.step === currentStep);
    if (!stepData || stepData.branches.length === 0) {
      return [[currentStep]];
    }

    if (visited.has(currentStep)) {
      return [[currentStep]];
    }

    const newVisited = new Set(visited);
    newVisited.add(currentStep);

    const paths = [];
    for (const branch of stepData.branches) {
      const subPaths = generatePaths(branch, newVisited);
      for (const subPath of subPaths) {
        paths.push([currentStep, ...subPath]);
      }
    }
    return paths;
  };

  // Scenario 1 calculations
  const n1 = requestTypes.length;
  const totalSequences = factorial(n1);
  const allPermutations = n1 <= 5 ? generatePermutations(requestTypes) : [];
  const probabilityPerSequence = n1 > 0 ? 1 / totalSequences : 0;

  // Scenario 2 calculations
  const n2 = microservices.length;
  const k2 = Math.min(failureCount, n2);
  const totalCombinations = combination(n2, k2);
  const allCombinations = n2 <= 6 ? generateCombinations(microservices, k2) : [];
  const probabilityPerCombination = totalCombinations > 0 ? 1 / totalCombinations : 0;

  // Scenario 3 calculations
  const allPaths = generatePaths('Homepage');
  const totalPaths = allPaths.length;
  const successfulPaths = allPaths.filter(path => 
    path[path.length - 1] === 'Payment Success'
  );
  const totalSuccessfulPaths = successfulPaths.length;
  const expectedConversions = totalPaths > 0 ? totalSuccessfulPaths * conversionRate : 0;

  // Add/Remove functions for Scenario 1
  const addRequestType = () => {
    if (newRequestType.trim() && !requestTypes.includes(newRequestType.trim())) {
      setRequestTypes([...requestTypes, newRequestType.trim()]);
      setNewRequestType('');
    }
  };

  const removeRequestType = (index) => {
    setRequestTypes(requestTypes.filter((_, i) => i !== index));
  };

  // Add/Remove functions for Scenario 2
  const addMicroservice = () => {
    if (newMicroservice.trim() && !microservices.includes(newMicroservice.trim())) {
      setMicroservices([...microservices, newMicroservice.trim()]);
      setNewMicroservice('');
    }
  };

  const removeMicroservice = (index) => {
    setMicroservices(microservices.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <SectionHeader 
        title="Counting Methods in Microservices" 
        icon={Users}
        description="Explore permutations, combinations, and enumeration in real-world microservice scenarios"
      />

      {/* Scenario 1: User Arrival Sequences (Permutations) */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="flex items-start gap-3 mb-4">
          <Users className="w-6 h-6 text-blue-600 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-blue-900">Scenario 1: User Arrival Sequences</h3>
            <p className="text-sm text-blue-700 mt-1">
              Counting unique sequences of user request types (Permutations - Order Matters)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h4 className="font-semibold text-blue-900 mb-3">Request Types</h4>
            <div className="space-y-2 mb-4">
              {requestTypes.map((type, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white p-2 rounded border border-blue-200">
                  <span className="text-gray-800">{type}</span>
                  <button 
                    onClick={() => removeRequestType(idx)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newRequestType}
                onChange={(e) => setNewRequestType(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addRequestType()}
                placeholder="Add request type"
                className="flex-1 px-3 py-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={addRequestType}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            <div className="mt-6 p-4 bg-white rounded border border-blue-200">
              <h5 className="font-semibold text-gray-800 mb-2">Formula</h5>
              <div className="text-sm font-mono bg-blue-100 p-3 rounded">
                Total Sequences = n! = {n1}! = {totalSequences.toLocaleString()}
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Where n = {n1} (number of request types)
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-blue-900 mb-3">All Possible Sequences</h4>
            <div className="bg-white p-4 rounded border border-blue-200 max-h-96 overflow-y-auto">
              {n1 <= 5 ? (
                <div className="space-y-2">
                  {allPermutations.map((perm, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                      <span className="text-sm font-mono">{perm.join(' → ')}</span>
                      <span className="text-xs text-blue-600">
                        P = {(probabilityPerSequence * 100).toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <p>Too many sequences to display ({totalSequences.toLocaleString()} total)</p>
                  <p className="text-xs mt-2">Each sequence has probability: {(probabilityPerSequence * 100).toFixed(4)}%</p>
                </div>
              )}
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded">
              <h5 className="font-semibold text-blue-900 mb-2">Probability Analysis</h5>
              <p className="text-sm text-gray-700">
                Each sequence has equal probability of <span className="font-bold text-blue-700">{(probabilityPerSequence * 100).toFixed(4)}%</span>
              </p>
              <p className="text-xs text-gray-600 mt-1">
                P(specific sequence) = 1/{totalSequences}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Scenario 2: Component Failure Combinations */}
      <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
        <div className="flex items-start gap-3 mb-4">
          <Server className="w-6 h-6 text-orange-600 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-orange-900">Scenario 2: Component Failure Combinations</h3>
            <p className="text-sm text-orange-700 mt-1">
              Counting ways microservices can fail simultaneously (Combinations - Order Doesn't Matter)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h4 className="font-semibold text-orange-900 mb-3">Microservices</h4>
            <div className="space-y-2 mb-4">
              {microservices.map((service, idx) => (
                <div key={idx} className="flex items-center justify-between bg-white p-2 rounded border border-orange-200">
                  <span className="text-gray-800">{service}</span>
                  <button 
                    onClick={() => removeMicroservice(idx)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newMicroservice}
                onChange={(e) => setNewMicroservice(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addMicroservice()}
                placeholder="Add microservice"
                className="flex-1 px-3 py-2 border border-orange-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={addMicroservice}
                className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-orange-900 mb-2">
                Number of Failed Components (k): {k2}
              </label>
              <input
                type="range"
                min="1"
                max={n2}
                value={k2}
                onChange={(e) => setFailureCount(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
              />
            </div>

            <div className="mt-6 p-4 bg-white rounded border border-orange-200">
              <h5 className="font-semibold text-gray-800 mb-2">Formula</h5>
              <div className="text-sm font-mono bg-orange-100 p-3 rounded">
                C(n,k) = n! / (k!(n-k)!)
              </div>
              <div className="text-sm font-mono bg-orange-100 p-3 rounded mt-2">
                C({n2},{k2}) = {n2}! / ({k2}!×{n2-k2}!) = {totalCombinations.toLocaleString()}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-orange-900 mb-3">All Failure Combinations</h4>
            <div className="bg-white p-4 rounded border border-orange-200 max-h-96 overflow-y-auto">
              {n2 <= 6 ? (
                <div className="space-y-2">
                  {allCombinations.map((combo, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-orange-50 rounded">
                      <span className="text-sm font-mono">{combo.join(', ')}</span>
                      <span className="text-xs text-orange-600">
                        P = {(probabilityPerCombination * 100).toFixed(2)}%
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 py-8">
                  <p>Too many combinations to display ({totalCombinations.toLocaleString()} total)</p>
                  <p className="text-xs mt-2">Each combination has probability: {(probabilityPerCombination * 100).toFixed(4)}%</p>
                </div>
              )}
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded">
              <h5 className="font-semibold text-orange-900 mb-2">Probability Analysis</h5>
              <p className="text-sm text-gray-700">
                Each combination has equal probability of <span className="font-bold text-orange-700">{(probabilityPerCombination * 100).toFixed(4)}%</span>
              </p>
              <p className="text-xs text-gray-600 mt-1">
                P(specific combination) = 1/{totalCombinations}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Scenario 3: Application Paths (Enumeration) */}
      <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <div className="flex items-start gap-3 mb-4">
          <GitMerge className="w-6 h-6 text-green-600 mt-1" />
          <div>
            <h3 className="text-xl font-bold text-green-900">Scenario 3: Application Paths</h3>
            <p className="text-sm text-green-700 mt-1">
              Enumerating all possible user journeys through the application
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div>
            <h4 className="font-semibold text-green-900 mb-3">Path Configuration</h4>
            <div>
              <label className="block text-sm font-medium text-green-900 mb-2">
                Conversion Rate: {(conversionRate * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={conversionRate * 100}
                onChange={(e) => setConversionRate(parseInt(e.target.value) / 100)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
            </div>

            <div className="mt-6 p-4 bg-white rounded border border-green-200">
              <h5 className="font-semibold text-gray-800 mb-2">Path Statistics</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Paths:</span>
                  <span className="font-bold text-green-700">{totalPaths}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Successful Paths:</span>
                  <span className="font-bold text-green-700">{totalSuccessfulPaths}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate:</span>
                  <span className="font-bold text-green-700">
                    {totalPaths > 0 ? ((totalSuccessfulPaths / totalPaths) * 100).toFixed(2) : 0}%
                  </span>
                </div>
                <div className="flex justify-between border-t pt-2">
                  <span className="text-gray-600">Expected Conversions:</span>
                  <span className="font-bold text-green-700">{expectedConversions.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded">
              <h5 className="font-semibold text-green-900 mb-2">Formula</h5>
              <div className="text-sm space-y-1">
                <p className="font-mono">Expected Conversions = Successful Paths × Conversion Rate</p>
                <p className="font-mono">= {totalSuccessfulPaths} × {conversionRate} = {expectedConversions.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-green-900 mb-3">All Paths (Enumeration)</h4>
            <div className="bg-white p-4 rounded border border-green-200 max-h-96 overflow-y-auto">
              <div className="space-y-2">
                {allPaths.map((path, idx) => {
                  const isSuccessful = path[path.length - 1] === 'Payment Success';
                  return (
                    <div 
                      key={idx} 
                      className={`p-2 rounded ${isSuccessful ? 'bg-green-100 border border-green-300' : 'bg-gray-50'}`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-gray-600">Path {idx + 1}</span>
                        {isSuccessful && (
                          <span className="text-xs text-green-700 font-semibold">✓ Successful</span>
                        )}
                      </div>
                      <div className="text-sm font-mono text-gray-700">
                        {path.join(' → ')}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">Summary: Counting Methods</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">Permutations</h4>
            <p className="text-sm text-gray-700">
              <strong>Order matters</strong> - Used when sequence is important (e.g., login → search → checkout vs. search → login → checkout are different)
            </p>
            <p className="text-xs font-mono mt-2 bg-blue-50 p-2 rounded">n! = n × (n-1) × ... × 1</p>
          </div>

          <div className="bg-white p-4 rounded border border-orange-200">
            <h4 className="font-semibold text-orange-900 mb-2">Combinations</h4>
            <p className="text-sm text-gray-700">
              <strong>Order doesn't matter</strong> - Used when selecting a group (e.g., which 2 services failed, regardless of order)
            </p>
            <p className="text-xs font-mono mt-2 bg-orange-50 p-2 rounded">C(n,k) = n! / (k!(n-k)!)</p>
          </div>

          <div className="bg-white p-4 rounded border border-green-200">
            <h4 className="font-semibold text-green-900 mb-2">Enumeration</h4>
            <p className="text-sm text-gray-700">
              <strong>List all possibilities</strong> - Used when paths branch (e.g., all possible user journeys through app)
            </p>
            <p className="text-xs font-mono mt-2 bg-green-50 p-2 rounded">Count by listing</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CountingModule;
