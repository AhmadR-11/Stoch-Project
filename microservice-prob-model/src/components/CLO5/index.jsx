import React, { useState } from 'react';
import { GitMerge } from 'lucide-react';
import MarkovChainsModule from './MarkovChainsModule';
import DiscreteMarkovModule from './DiscreteMarkovModule';
import ContinuousMarkovModule from './ContinuousMarkovModule';
import ReliabilityModelingModule from './ReliabilityModelingModule';
import ApplicationsModule from './ApplicationsModule';

const CLO5 = () => {
  const [activeModule, setActiveModule] = useState('intro');

  const modules = [
    { id: 'intro', name: 'Markov Chains', icon: GitMerge },
    { id: 'discrete', name: 'Discrete-Time', icon: GitMerge },
    { id: 'continuous', name: 'Continuous-Time', icon: GitMerge },
    { id: 'reliability', name: 'Reliability Modeling', icon: GitMerge },
    { id: 'applications', name: 'Applications', icon: GitMerge }
  ];

  const renderModule = () => {
    switch (activeModule) {
      case 'intro':
        return <MarkovChainsModule />;
      case 'discrete':
        return <DiscreteMarkovModule />;
      case 'continuous':
        return <ContinuousMarkovModule />;
      case 'reliability':
        return <ReliabilityModelingModule />;
      case 'applications':
        return <ApplicationsModule />;
      default:
        return <MarkovChainsModule />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            CLO 5: Markov Chains & Stochastic Processes
          </h1>
          <p className="text-gray-600">
            Apply discrete and continuous Markov chains to solve real-world software engineering problems. 
            Model microservice reliability, user traffic, and system performance using transition matrices and steady-state analysis.
          </p>
        </div>

        {/* Module Navigation */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  activeModule === module.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <module.icon size={18} />
                {module.name}
              </button>
            ))}
          </div>
        </div>

        {/* Active Module Content */}
        <div className="animate-fadeIn">
          {renderModule()}
        </div>
      </div>
    </div>
  );
};

export default CLO5;
