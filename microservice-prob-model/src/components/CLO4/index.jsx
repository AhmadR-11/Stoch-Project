import React, { useState } from 'react';
import { Sparkles, TrendingUp, GitMerge, Activity } from 'lucide-react';
import RandomProcessesModule from './RandomProcessesModule';
import MeanVarianceModule from './MeanVarianceModule';
import AutocorrelationModule from './AutocorrelationModule';

const CLO4 = () => {
  const [activeModule, setActiveModule] = useState('intro');

  const modules = [
    { id: 'intro', name: 'Random Processes', icon: Sparkles, component: RandomProcessesModule },
    { id: 'meanvar', name: 'Mean & Variance', icon: TrendingUp, component: MeanVarianceModule },
    { id: 'autocorr', name: 'Autocorrelation', icon: GitMerge, component: AutocorrelationModule },
  ];

  const ActiveComponent = modules.find(m => m.id === activeModule)?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Activity className="text-cyan-600" size={40} />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              CLO 4: Mean, Variance, and Autocorrelation of Random Processes
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Analyze stochastic processes in microservice systems: understand temporal statistics, correlation structure, 
            and their applications in performance monitoring, capacity planning, and predictive analytics.
          </p>
        </div>

        {/* Sub-navigation */}
        <div className="mb-8 bg-white rounded-2xl shadow-lg p-2 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {modules.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveModule(id)}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeModule === id
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white shadow-lg transform scale-105'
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
            <span className="font-semibold text-cyan-600">CLO 4 Coverage:</span> Random process classification 
            (discrete/continuous time & state) • Stationarity (SSS, WSS) & Ergodicity • 
            Ensemble mean & variance μₓ(t), σₓ²(t) • Autocorrelation function Rₓ(τ) • 
            Autocovariance Cₓ(τ) • Correlation coefficient ρₓ(τ) • 
            Time-series analysis for microservice monitoring • Capacity planning & anomaly detection
          </p>
        </div>
      </div>
    </div>
  );
};

export default CLO4;
