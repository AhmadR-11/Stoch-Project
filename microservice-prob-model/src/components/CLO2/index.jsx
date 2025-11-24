import React, { useState } from 'react';
import { Hash, Activity, GitMerge } from 'lucide-react';
import DiscreteRVModule from './DiscreteRVModule';
import ContinuousRVModule from './ContinuousRVModule';
import MixedRVModule from './MixedRVModule';

const CLO2 = () => {
  const [activeTab, setActiveTab] = useState('discrete');

  return (
    <div className="space-y-6">
      {/* Project Context Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 md:p-8 text-white shadow-lg">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">CLO 2: Random Variable Classification</h1>
        <p className="text-emerald-100 max-w-3xl text-sm md:text-base">
          Classify and analyze microservice metrics as Discrete, Continuous, or Mixed random variables.
          Understanding RV types is essential for selecting appropriate probability models for system behavior.
        </p>
      </div>

      {/* Sub Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-2">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'discrete', label: 'Discrete RV', icon: Hash },
            { id: 'continuous', label: 'Continuous RV', icon: Activity },
            { id: 'mixed', label: 'Mixed RV', icon: GitMerge },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[140px] px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2
                ${activeTab === tab.id 
                  ? 'bg-emerald-600 text-white shadow-md' 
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
        {activeTab === 'discrete' && <DiscreteRVModule />}
        {activeTab === 'continuous' && <ContinuousRVModule />}
        {activeTab === 'mixed' && <MixedRVModule />}
      </div>
    </div>
  );
};

export default CLO2;
