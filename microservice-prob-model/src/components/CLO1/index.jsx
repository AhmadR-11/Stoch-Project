import React, { useState } from 'react';
import { Activity, BarChart3, PieChart, AlertTriangle } from 'lucide-react';
import SetTheoryModule from './SetTheoryModule';
import CountingModule from './CountingModule';
import ProbabilityModule from './ProbabilityModule';

const CLO1 = () => {
  const [activeTab, setActiveTab] = useState('set');

  return (
    <div className="space-y-6">
      {/* Project Context Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 md:p-8 text-white shadow-lg">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">CLO 1: Microservice Reliability Analyzer</h1>
        <p className="text-blue-100 max-w-3xl text-sm md:text-base">
          Project Scenario: Analyzing real user traffic and component failures. 
          This dashboard helps calculate reliability using Counting Methods, Set Theory, and Probability Laws.
        </p>
      </div>

      {/* Sub Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'set', label: 'Set Theory', icon: PieChart },
            { id: 'count', label: 'Counting', icon: BarChart3 },
            { id: 'prob', label: 'Probability Laws', icon: AlertTriangle },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2
                ${activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <tab.icon size={16} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Module Rendering */}
      <div className="transition-all duration-300 ease-in-out">
        {activeTab === 'set' && <SetTheoryModule />}
        {activeTab === 'count' && <CountingModule />}
        {activeTab === 'prob' && <ProbabilityModule />}
      </div>
    </div>
  );
};

export default CLO1;
