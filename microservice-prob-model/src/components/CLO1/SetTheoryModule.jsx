import React, { useState } from 'react';
import { PieChart, Calculator } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';
import { toPct } from '../../utils/helpers';

const SetTheoryModule = () => {
  // Scenario: Service A (Database) and Service B (Cache)
  const [probA, setProbA] = useState(0.1); // P(Fail A)
  const [probB, setProbB] = useState(0.15); // P(Fail B)
  // P(A intersect B) cannot be greater than P(A) or P(B)
  const [probIntersect, setProbIntersect] = useState(0.05);

  // Calculate max allowed intersection
  const maxIntersect = Math.min(probA, probB);
  const actualIntersect = Math.min(probIntersect, maxIntersect);

  const probUnion = probA + probB - actualIntersect; // P(A U B)
  const probNeither = 1 - probUnion; // P(A' n B') - System Healthy

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Set Theory: Component Failure Analysis" 
        icon={PieChart}
        description="Analyze the reliability of two dependent microservices (e.g., Database and Cache) using Set Theory laws. Calculate the probability of system outages."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Calculator size={18} /> Configuration
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                P(Database Fail) = {probA.toFixed(2)}
              </label>
              <input 
                type="range" min="0" max="0.5" step="0.01" 
                value={probA} onChange={(e) => setProbA(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                P(Cache Fail) = {probB.toFixed(2)}
              </label>
              <input 
                type="range" min="0" max="0.5" step="0.01" 
                value={probB} onChange={(e) => setProbB(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                P(Both Fail simultaneously) = {actualIntersect.toFixed(2)}
              </label>
              <input 
                type="range" min="0" max={maxIntersect} step="0.01" 
                value={probIntersect} onChange={(e) => setProbIntersect(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              <p className="text-xs text-gray-500 mt-1">
                Note: Intersection cannot exceed individual probabilities.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Calculated Results:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>Total Failure Probability (P(A ∪ B)):</span>
                <span className="font-bold text-red-600">{toPct(probUnion)}</span>
              </li>
              <li className="flex justify-between">
                <span>System Fully Healthy (P(A' ∩ B')):</span>
                <span className="font-bold text-green-600">{toPct(probNeither)}</span>
              </li>
              <li className="flex justify-between">
                <span>Only Database Fails (P(A \ B)):</span>
                <span className="font-bold text-gray-700">{toPct(probA - actualIntersect)}</span>
              </li>
            </ul>
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center">
          <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">Visualization</h3>
          {/* Custom SVG Venn Diagram */}
          <svg viewBox="0 0 400 300" className="w-full max-w-md h-64">
            {/* Background */}
            <rect x="10" y="10" width="380" height="280" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <text x="20" y="35" className="text-xs fill-gray-500 font-mono">Sample Space S</text>
            
            {/* Circle A (DB) */}
            <circle cx="150" cy="150" r={80 + (probA * 50)} 
              fill="rgba(59, 130, 246, 0.5)" stroke="#2563eb" strokeWidth="3" 
            />
            <text x="110" y="150" className="text-sm font-bold fill-blue-900">DB Fail</text>

            {/* Circle B (Cache) */}
            <circle cx="250" cy="150" r={80 + (probB * 50)} 
              fill="rgba(168, 85, 247, 0.5)" stroke="#9333ea" strokeWidth="3" 
            />
            <text x="270" y="150" className="text-sm font-bold fill-purple-900">Cache Fail</text>

            {/* Labels */}
            <text x="200" y="280" textAnchor="middle" className="text-xs fill-gray-700 font-medium">
              Overlap = Simultaneous Failure P(A ∩ B)
            </text>
          </svg>
        </Card>
      </div>
    </div>
  );
};

export default SetTheoryModule;