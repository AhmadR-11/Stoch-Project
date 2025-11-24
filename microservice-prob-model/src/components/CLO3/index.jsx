import React, { useState } from 'react';
import { Activity, TrendingUp, Layers, GitBranch, Bell, Calculator } from 'lucide-react';
import GaussianModule from './GaussianModule';
import MomentsModule from './MomentsModule';
import DistributionsModule from './DistributionsModule';
import ConditionalProbModule from './ConditionalProbModule';

const CLO3 = () => {
  const [activeModule, setActiveModule] = useState('gaussian');

  const modules = [
    { id: 'gaussian', name: 'Gaussian/Normal RV', icon: Bell, component: GaussianModule },
    { id: 'moments', name: 'Moments & Central Moments', icon: Calculator, component: MomentsModule },
    { id: 'distributions', name: 'Distribution Functions', icon: Layers, component: DistributionsModule },
    { id: 'conditional', name: 'Conditional Probability', icon: GitBranch, component: ConditionalProbModule },
  ];

  const ActiveComponent = modules.find(m => m.id === activeModule)?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <TrendingUp className="text-purple-600" size={40} />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              CLO 3: Probability Distribution Functions & Moments
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Calculate probability mass, density and distribution functions. Understand mean, variance, standard deviation, 
            and explore discrete & continuous distributions for microservice reliability modeling.
          </p>
        </div>

        {/* Sub-navigation */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {modules.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveModule(id)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeModule === id
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon size={18} />
                <span className="hidden md:inline">{name}</span>
                <span className="md:hidden">{name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Module Content */}
        <div className="animate-fadeIn">
          {ActiveComponent && <ActiveComponent />}
        </div>

        {/* Footer Note */}
        <div className="mt-8 p-4 bg-white rounded-xl shadow-sm border border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-purple-600">CLO 3 Coverage:</span> PDF, CDF, PMF calculations • 
            Gaussian/Normal RV with Q & Φ tables • Moments (Mean, Variance, Std Dev) • 
            Discrete distributions (Bernoulli, Binomial, Poisson) • 
            Continuous distributions (Uniform, Exponential, Gaussian) • 
            Conditional Probability & Law of Total Probability
          </p>
        </div>
      </div>
    </div>
  );
};

export default CLO3;
