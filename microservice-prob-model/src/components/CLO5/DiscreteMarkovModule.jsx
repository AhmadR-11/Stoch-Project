import React, { useState } from 'react';
import { GitMerge, Calculator, TrendingUp, Plus, Trash2, Edit2 } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const DiscreteMarkovModule = () => {
  // Dynamic states
  const [stateNames, setStateNames] = useState(['UP', 'DEGRADED', 'DOWN']);
  const [transitionMatrix, setTransitionMatrix] = useState([
    [0.9, 0.08, 0.02],
    [0.3, 0.6, 0.1],
    [0.1, 0.2, 0.7]
  ]);
  const [nSteps, setNSteps] = useState(2);
  const [initialState, setInitialState] = useState(0);
  const [newStateName, setNewStateName] = useState('');
  const [editingStateIndex, setEditingStateIndex] = useState(null);
  const [editingStateName, setEditingStateName] = useState('');
  
  const numStates = stateNames.length;

  // Add new state
  const addState = () => {
    if (!newStateName.trim()) return;
    
    const name = newStateName.trim();
    const n = numStates;
    
    // Add new state name
    setStateNames([...stateNames, name]);
    
    // Expand matrix: add new row and column
    const newMatrix = transitionMatrix.map(row => [...row, 0]);
    newMatrix.push(new Array(n + 1).fill(0));
    
    // Set diagonal to 1 for new state (stays in itself)
    newMatrix[n][n] = 1;
    
    setTransitionMatrix(newMatrix);
    setNewStateName('');
  };
  
  // Remove state
  const removeState = (index) => {
    if (numStates <= 2) {
      alert('Need at least 2 states!');
      return;
    }
    
    // Remove state name
    const newNames = stateNames.filter((_, i) => i !== index);
    setStateNames(newNames);
    
    // Remove row and column from matrix
    const newMatrix = transitionMatrix
      .filter((_, i) => i !== index)
      .map(row => row.filter((_, j) => j !== index));
    
    setTransitionMatrix(newMatrix);
    
    // Adjust initial state if needed
    if (initialState >= newNames.length) {
      setInitialState(0);
    }
  };
  
  // Edit state name
  const startEditingState = (index) => {
    setEditingStateIndex(index);
    setEditingStateName(stateNames[index]);
  };
  
  const saveStateName = () => {
    if (!editingStateName.trim()) return;
    const newNames = [...stateNames];
    newNames[editingStateIndex] = editingStateName.trim();
    setStateNames(newNames);
    setEditingStateIndex(null);
  };

  // Update matrix entry
  const updateMatrix = (i, j, value) => {
    const newMatrix = transitionMatrix.map(row => [...row]);
    newMatrix[i][j] = Math.max(0, Math.min(1, parseFloat(value) || 0));
    setTransitionMatrix(newMatrix);
  };

  // Normalize row to sum to 1
  const normalizeRow = (rowIdx) => {
    const row = transitionMatrix[rowIdx];
    const sum = row.reduce((a, b) => a + b, 0);
    if (sum === 0) return;
    
    const newMatrix = transitionMatrix.map((r, idx) => 
      idx === rowIdx ? r.map(val => val / sum) : [...r]
    );
    setTransitionMatrix(newMatrix);
  };

  // Matrix multiplication for n-step transitions
  const matrixMultiply = (A, B) => {
    const result = Array(A.length).fill(0).map(() => Array(B[0].length).fill(0));
    for (let i = 0; i < A.length; i++) {
      for (let j = 0; j < B[0].length; j++) {
        for (let k = 0; k < A[0].length; k++) {
          result[i][j] += A[i][k] * B[k][j];
        }
      }
    }
    return result;
  };

  // Calculate P^n
  const calculateNStepMatrix = () => {
    let result = transitionMatrix.map(row => [...row]);
    for (let i = 1; i < nSteps; i++) {
      result = matrixMultiply(result, transitionMatrix);
    }
    return result;
  };

  // Calculate steady-state (simple power method)
  const calculateSteadyState = () => {
    let P = transitionMatrix.map(row => [...row]);
    // P^100 approximation
    for (let i = 0; i < 100; i++) {
      P = matrixMultiply(P, transitionMatrix);
    }
    return P[0]; // Any row converges to steady state
  };

  const nStepMatrix = nSteps > 1 ? calculateNStepMatrix() : transitionMatrix;
  const steadyState = calculateSteadyState();

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Discrete-Time Markov Chains (DTMC)" 
        icon={GitMerge}
        description="Build and analyze discrete-time Markov chains with transition matrices, n-step probabilities, and steady-state distributions. Model microservice component states and their evolution over time."
      />

      {/* Add/Edit States */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <Plus size={24} />
          Build Your Own Markov Chain
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Add New State:</h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={newStateName}
                onChange={(e) => setNewStateName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addState()}
                placeholder="Enter state name (e.g., IDLE, BUSY)"
                className="flex-1 px-3 py-2 border rounded-lg text-sm"
              />
              <button
                onClick={addState}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
              >
                <Plus size={18} />
                Add
              </button>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              💡 Add states to represent different conditions in your system
            </p>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Current States ({numStates}):</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {stateNames.map((name, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  {editingStateIndex === idx ? (
                    <>
                      <input
                        type="text"
                        value={editingStateName}
                        onChange={(e) => setEditingStateName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && saveStateName()}
                        className="flex-1 px-2 py-1 border rounded text-sm"
                        autoFocus
                      />
                      <button
                        onClick={saveStateName}
                        className="px-2 py-1 bg-blue-600 text-white rounded text-xs"
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 font-mono text-sm">{name}</span>
                      <button
                        onClick={() => startEditingState(idx)}
                        className="p-1 text-blue-600 hover:bg-blue-100 rounded"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => removeState(idx)}
                        className="p-1 text-red-600 hover:bg-red-100 rounded"
                        disabled={numStates <= 2}
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* State Diagram Visualization */}
      <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">📊 Real-Time State Transition Diagram</h3>
        <div className="bg-white p-6 rounded-lg">
          <svg viewBox="0 0 600 400" className="w-full" style={{ maxHeight: '400px' }}>
            {/* States - positioned in a circle */}
            {stateNames.map((name, idx) => {
              const angle = (idx / numStates) * 2 * Math.PI - Math.PI / 2;
              const radius = Math.min(150, 120 + numStates * 5);
              const x = 300 + radius * Math.cos(angle);
              const y = 200 + radius * Math.sin(angle);
              const colors = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
              const color = colors[idx % colors.length];
              
              return (
                <g key={idx}>
                  <circle 
                    cx={x} 
                    cy={y} 
                    r="35" 
                    fill={color} 
                    opacity="0.2" 
                    stroke={color} 
                    strokeWidth="3"
                  />
                  <text 
                    x={x} 
                    y={y + 5} 
                    textAnchor="middle" 
                    fontSize="12" 
                    fontWeight="bold"
                    fill="#333"
                  >
                    {name.length > 8 ? name.substring(0, 7) + '...' : name}
                  </text>
                </g>
              );
            })}

            {/* Transitions */}
            {stateNames.map((fromName, i) => {
              const angleFrom = (i / numStates) * 2 * Math.PI - Math.PI / 2;
              const radius = Math.min(150, 120 + numStates * 5);
              const xFrom = 300 + radius * Math.cos(angleFrom);
              const yFrom = 200 + radius * Math.sin(angleFrom);
              
              return stateNames.map((toName, j) => {
                const prob = transitionMatrix[i][j];
                if (prob < 0.01) return null; // Don't show very small probabilities
                
                if (i === j) {
                  // Self loop
                  const loopAngle = angleFrom + Math.PI / 2;
                  const loopX = xFrom + 40 * Math.cos(loopAngle);
                  const loopY = yFrom + 40 * Math.sin(loopAngle);
                  return (
                    <g key={`${i}-${j}`}>
                      <path 
                        d={`M ${xFrom + 30 * Math.cos(loopAngle)} ${yFrom + 30 * Math.sin(loopAngle)} Q ${loopX} ${loopY} ${xFrom + 30 * Math.cos(loopAngle + 0.5)} ${yFrom + 30 * Math.sin(loopAngle + 0.5)}`}
                        stroke={`rgba(99, 102, 241, ${prob})`}
                        strokeWidth="2"
                        fill="none"
                        markerEnd="url(#arrow-self)"
                      />
                      <text 
                        x={loopX} 
                        y={loopY - 5} 
                        fontSize="9" 
                        fill="#333"
                        textAnchor="middle"
                      >
                        {prob.toFixed(2)}
                      </text>
                    </g>
                  );
                }
                
                // Arrow between different states
                const angleTo = (j / numStates) * 2 * Math.PI - Math.PI / 2;
                const xTo = 300 + radius * Math.cos(angleTo);
                const yTo = 200 + radius * Math.sin(angleTo);
                
                // Offset for bidirectional arrows
                const dx = xTo - xFrom;
                const dy = yTo - yFrom;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const offsetX = -dy / dist * 15;
                const offsetY = dx / dist * 15;
                
                const startX = xFrom + offsetX;
                const startY = yFrom + offsetY;
                const endX = xTo + offsetX;
                const endY = yTo + offsetY;
                
                // Adjust for circle radius
                const arrowAngle = Math.atan2(endY - startY, endX - startX);
                const finalStartX = startX + 35 * Math.cos(arrowAngle);
                const finalStartY = startY + 35 * Math.sin(arrowAngle);
                const finalEndX = endX - 35 * Math.cos(arrowAngle);
                const finalEndY = endY - 35 * Math.sin(arrowAngle);
                
                const midX = (finalStartX + finalEndX) / 2;
                const midY = (finalStartY + finalEndY) / 2;
                
                return (
                  <g key={`${i}-${j}`}>
                    <line 
                      x1={finalStartX} 
                      y1={finalStartY} 
                      x2={finalEndX} 
                      y2={finalEndY} 
                      stroke={`rgba(99, 102, 241, ${prob})`}
                      strokeWidth={Math.max(1.5, prob * 4)}
                      markerEnd="url(#arrow-general)"
                    />
                    <text 
                      x={midX} 
                      y={midY - 5} 
                      fontSize="9" 
                      fill="#333"
                      textAnchor="middle"
                    >
                      {prob.toFixed(2)}
                    </text>
                  </g>
                );
              });
            })}

            <defs>
              <marker id="arrow-general" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
              </marker>
              <marker id="arrow-self" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
              </marker>
            </defs>
          </svg>
          <p className="text-sm text-gray-600 text-center mt-4">
            🔄 Diagram updates automatically as you modify states and probabilities
          </p>
        </div>
      </Card>

      {/* Quick Examples */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">⚡ Quick Start Examples</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <button
            onClick={() => {
              setStateNames(['UP', 'DEGRADED', 'DOWN']);
              setTransitionMatrix([
                [0.9, 0.08, 0.02],
                [0.3, 0.6, 0.1],
                [0.1, 0.2, 0.7]
              ]);
            }}
            className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-left"
          >
            <div className="font-semibold text-green-800 mb-2">🟢 Server States</div>
            <p className="text-xs text-gray-600">3 states: UP, DEGRADED, DOWN</p>
          </button>
          
          <button
            onClick={() => {
              setStateNames(['IDLE', 'BUSY']);
              setTransitionMatrix([
                [0.6, 0.4],
                [0.3, 0.7]
              ]);
            }}
            className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-left"
          >
            <div className="font-semibold text-blue-800 mb-2">🔵 Simple 2-State</div>
            <p className="text-xs text-gray-600">Basic: IDLE ↔ BUSY</p>
          </button>
          
          <button
            onClick={() => {
              setStateNames(['START', 'PROCESS', 'WAIT', 'COMPLETE']);
              setTransitionMatrix([
                [0, 1, 0, 0],
                [0, 0.5, 0.3, 0.2],
                [0, 0.7, 0.2, 0.1],
                [0, 0, 0, 1]
              ]);
            }}
            className="p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-left"
          >
            <div className="font-semibold text-purple-800 mb-2">🟣 Workflow</div>
            <p className="text-xs text-gray-600">4 states with absorbing end</p>
          </button>
        </div>
      </Card>

      {/* Transition Matrix Editor */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4 flex items-center gap-2">
          <Calculator size={24} />
          Transition Matrix Editor
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Edit Transition Matrix P:</h4>
            <div className="bg-white p-4 rounded-lg">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border p-2 bg-gray-100 text-xs">From \ To</th>
                    {stateNames.map((name, j) => (
                      <th key={j} className="border p-2 bg-gray-100 text-xs">{name}</th>
                    ))}
                    <th className="border p-2 bg-gray-100 text-xs">Sum</th>
                    <th className="border p-2 bg-gray-100 text-xs">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {transitionMatrix.map((row, i) => (
                    <tr key={i}>
                      <td className="border p-2 bg-gray-50 font-semibold text-xs">{stateNames[i]}</td>
                      {row.map((val, j) => (
                        <td key={j} className="border p-1">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            max="1"
                            value={val.toFixed(3)}
                            onChange={(e) => updateMatrix(i, j, e.target.value)}
                            className="w-full p-1 text-xs border rounded text-center"
                          />
                        </td>
                      ))}
                      <td className="border p-2 text-xs text-center">
                        <span className={row.reduce((a, b) => a + b, 0).toFixed(3) === '1.000' ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                          {row.reduce((a, b) => a + b, 0).toFixed(3)}
                        </span>
                      </td>
                      <td className="border p-1">
                        <button
                          onClick={() => normalizeRow(i)}
                          className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                        >
                          Normalize
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-gray-600 mt-2">
                ⚠️ Each row must sum to 1 (valid probability distribution)
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Matrix Properties:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between p-2 bg-blue-50 rounded">
                  <span>Size:</span>
                  <span className="font-mono">{numStates}×{numStates}</span>
                </div>
                <div className="flex justify-between p-2 bg-green-50 rounded">
                  <span>Stochastic:</span>
                  <span className="font-bold">
                    {transitionMatrix.every(row => Math.abs(row.reduce((a,b) => a+b, 0) - 1) < 0.001) ? '✅ Yes' : '❌ No'}
                  </span>
                </div>
                <div className="p-2 bg-purple-50 rounded">
                  <div className="font-semibold mb-1">Chapman-Kolmogorov:</div>
                  <div className="text-xs font-mono">P⁽ⁿ⁺ᵐ⁾ = P⁽ⁿ⁾ × P⁽ᵐ⁾</div>
                  <div className="text-xs text-gray-600 mt-1">n-step transitions via matrix powers</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-3">Preset Examples:</h4>
              <div className="space-y-2">
                <button
                  onClick={() => setTransitionMatrix([
                    [0.9, 0.08, 0.02],
                    [0.3, 0.6, 0.1],
                    [0.1, 0.2, 0.7]
                  ])}
                  className="w-full text-left text-xs p-2 bg-green-50 hover:bg-green-100 rounded"
                >
                  🟢 High Reliability (90% uptime)
                </button>
                <button
                  onClick={() => setTransitionMatrix([
                    [0.7, 0.2, 0.1],
                    [0.4, 0.4, 0.2],
                    [0.2, 0.3, 0.5]
                  ])}
                  className="w-full text-left text-xs p-2 bg-yellow-50 hover:bg-yellow-100 rounded"
                >
                  🟡 Medium Reliability (70% uptime)
                </button>
                <button
                  onClick={() => setTransitionMatrix([
                    [0.5, 0.3, 0.2],
                    [0.3, 0.4, 0.3],
                    [0.0, 0.0, 1.0]
                  ])}
                  className="w-full text-left text-xs p-2 bg-red-50 hover:bg-red-100 rounded"
                >
                  🔴 Absorbing State (DOWN is permanent)
                </button>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* N-Step Transition Probabilities */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <h3 className="text-xl font-bold text-green-900 mb-4 flex items-center gap-2">
          <TrendingUp size={24} />
          N-Step Transition Analysis
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Calculate P⁽ⁿ⁾:</h4>
            <div className="bg-white p-4 rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of steps (n): {nSteps}
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={nSteps}
                  onChange={(e) => setNSteps(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="text-xs text-gray-600 mt-1">
                  Computing P^{nSteps} = P × P × ... × P ({nSteps} times)
                </div>
              </div>

              <div>
                <div className="font-semibold text-gray-800 mb-2">P⁽{nSteps}⁾ Matrix:</div>
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr>
                      <th className="border p-1 bg-gray-100">From \ To</th>
                      {stateNames.map((name, j) => (
                        <th key={j} className="border p-1 bg-gray-100">{name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {nStepMatrix.map((row, i) => (
                      <tr key={i}>
                        <td className="border p-1 bg-gray-50 font-semibold">{stateNames[i]}</td>
                        {row.map((val, j) => (
                          <td key={j} className="border p-1 text-center">
                            {val.toFixed(4)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-blue-50 p-3 rounded">
                <div className="font-semibold text-blue-800 mb-1">Interpretation:</div>
                <p className="text-xs text-gray-700">
                  P⁽{nSteps}⁾[i][j] = Probability of being in state j after {nSteps} steps, starting from state i
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Example Calculation:</h4>
            <div className="bg-white p-4 rounded-lg space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Starting State:
                </label>
                <select
                  value={initialState}
                  onChange={(e) => setInitialState(parseInt(e.target.value))}
                  className="w-full p-2 border rounded"
                >
                  {stateNames.map((name, idx) => (
                    <option key={idx} value={idx}>{name} (State {idx})</option>
                  ))}
                </select>
              </div>

              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-2">
                  After {nSteps} steps from {stateNames[initialState]}:
                </div>
                <div className="space-y-1">
                  {stateNames.map((name, j) => (
                    <div key={j} className="flex justify-between items-center text-sm">
                      <span>P({name}):</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-4 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-full"
                            style={{ width: `${nStepMatrix[initialState][j] * 100}%` }}
                          />
                        </div>
                        <span className="font-mono font-bold w-16 text-right">
                          {(nStepMatrix[initialState][j] * 100).toFixed(2)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 p-3 rounded">
                <div className="font-semibold text-green-800 mb-1">Microservice Example:</div>
                <p className="text-xs text-gray-700">
                  If service starts {stateNames[initialState]}, after {nSteps} time units:
                </p>
                <ul className="text-xs text-gray-700 ml-4 mt-1 space-y-1">
                  {stateNames.map((name, j) => (
                    <li key={j}>
                      {(nStepMatrix[initialState][j] * 100).toFixed(1)}% chance in {name} state
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Steady-State Distribution */}
      <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">⚖️ Steady-State Distribution</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Long-Run Probabilities (π):</h4>
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded">
                <div className="text-sm mb-2">
                  Solving: <span className="font-mono">π = πP</span> and <span className="font-mono">Σπᵢ = 1</span>
                </div>
                <div className="text-xs text-gray-600">
                  Approximated by computing P^100 (convergence)
                </div>
              </div>

              <div className="space-y-2">
                {stateNames.map((name, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-semibold text-sm">π({name}):</span>
                    <div className="flex items-center gap-2">
                      <div className="w-40 bg-gray-200 rounded-full h-5 overflow-hidden">
                        <div
                          className={`h-full ${
                            i === 0 ? 'bg-green-500' : i === 1 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${steadyState[i] * 100}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold w-16 text-right">
                        {(steadyState[i] * 100).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-100 p-2 rounded text-xs">
                <strong>Verification:</strong> Σπᵢ = {steadyState.reduce((a, b) => a + b, 0).toFixed(4)}
                {Math.abs(steadyState.reduce((a, b) => a + b, 0) - 1) < 0.001 ? ' ✅' : ' ⚠️'}
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-3">Interpretation:</h4>
            <div className="space-y-3">
              <div className="bg-purple-50 p-3 rounded">
                <div className="font-semibold text-purple-800 mb-1">Steady-State Meaning:</div>
                <p className="text-xs text-gray-700">
                  In the long run, regardless of starting state, the system spends:
                </p>
                <ul className="text-xs text-gray-700 ml-4 mt-1 space-y-1">
                  {stateNames.map((name, i) => (
                    <li key={i}>
                      {(steadyState[i] * 100).toFixed(1)}% of time in <strong>{name}</strong> state
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 p-3 rounded">
                <div className="font-semibold text-green-800 mb-1">Availability Metric:</div>
                <div className="text-sm">
                  System Availability = π(UP) = <strong>{(steadyState[0] * 100).toFixed(2)}%</strong>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Long-term proportion of time service is operational
                </p>
              </div>

              <div className="bg-yellow-50 p-3 rounded">
                <div className="font-semibold text-yellow-800 mb-1">Key Properties:</div>
                <ul className="text-xs text-gray-700 space-y-1">
                  <li>✓ Independent of initial state</li>
                  <li>✓ Unique for ergodic chains</li>
                  <li>✓ Equals long-run time proportions</li>
                  <li>✓ Used for capacity planning, SLA design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Concepts */}
      <Card>
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 DTMC Key Concepts</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-blue-50 rounded">
            <div className="font-semibold text-blue-800 mb-2">Transition Matrix P:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• Rows sum to 1</li>
              <li>• P[i][j] = P(i to j in 1 step)</li>
              <li>• P^n for n-step transitions</li>
            </ul>
          </div>
          <div className="p-3 bg-purple-50 rounded">
            <div className="font-semibold text-purple-800 mb-2">Chapman-Kolmogorov:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• P⁽ⁿ⁺ᵐ⁾ = P⁽ⁿ⁾ × P⁽ᵐ⁾</li>
              <li>• Multi-step via matrix powers</li>
              <li>• Fundamental equation</li>
            </ul>
          </div>
          <div className="p-3 bg-green-50 rounded">
            <div className="font-semibold text-green-800 mb-2">Steady-State π:</div>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>• π = πP (equilibrium)</li>
              <li>• Long-run distribution</li>
              <li>• Reliability/availability metric</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default DiscreteMarkovModule;
