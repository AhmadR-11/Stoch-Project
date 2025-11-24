import React, { useState } from 'react';
import { 
  Activity, 
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import CLO1 from './components/CLO1';
import CLO2 from './components/CLO2';
import CLO3 from './components/CLO3';
import CLO4 from './components/CLO4';
import CLO5 from './components/CLO5';

const App = () => {
  const [activeCLO, setActiveCLO] = useState('clo1');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cloItems = [
    { id: 'clo1', label: 'CLO 1', description: 'Probability Foundations', color: 'from-blue-600 to-indigo-700' },
    { id: 'clo2', label: 'CLO 2', description: 'Random Variables', color: 'from-emerald-600 to-teal-700' },
    { id: 'clo3', label: 'CLO 3', description: 'Distributions & Moments', color: 'from-purple-600 to-pink-700' },
    { id: 'clo4', label: 'CLO 4', description: 'Random Processes', color: 'from-orange-600 to-red-700' },
    { id: 'clo5', label: 'CLO 5', description: 'Markov Chains', color: 'from-cyan-600 to-blue-700' },
  ];

  const handleCLOChange = (cloId) => {
    setActiveCLO(cloId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 font-sans text-slate-900">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg">
                <Activity className="text-white" size={24} />
              </div>
              <div>
                <span className="font-bold text-xl tracking-tight text-gray-900">ProbMod</span>
                <span className="hidden sm:inline text-gray-400 text-sm ml-2">Stochastic Processes</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {cloItems.map((clo) => (
                <button
                  key={clo.id}
                  onClick={() => handleCLOChange(clo.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex flex-col items-center
                    ${activeCLO === clo.id 
                      ? 'bg-gradient-to-r ' + clo.color + ' text-white shadow-md transform scale-105' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                >
                  <span className="font-semibold">{clo.label}</span>
                  <span className={`text-xs ${activeCLO === clo.id ? 'text-white/80' : 'text-gray-500'}`}>
                    {clo.description}
                  </span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-2">
              {cloItems.map((clo) => (
                <button
                  key={clo.id}
                  onClick={() => handleCLOChange(clo.id)}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all duration-200
                    ${activeCLO === clo.id 
                      ? 'bg-gradient-to-r ' + clo.color + ' text-white shadow-md' 
                      : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="font-semibold">{clo.label}</div>
                  <div className={`text-xs ${activeCLO === clo.id ? 'text-white/80' : 'text-gray-500'}`}>
                    {clo.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="transition-all duration-300 ease-in-out">
          {activeCLO === 'clo1' && <CLO1 />}
          {activeCLO === 'clo2' && <CLO2 />}
          {activeCLO === 'clo3' && <CLO3 />}
          {activeCLO === 'clo4' && <CLO4 />}
          {activeCLO === 'clo5' && <CLO5 />}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center border-t border-gray-200 mt-12">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-500 text-sm">
          <div className="flex items-center gap-2">
            <BookOpen size={16} />
            <span>Probability & Stochastic Processes Project</span>
          </div>
          <span className="hidden sm:inline">•</span>
          <span>Course Learning Outcomes Dashboard</span>
        </div>
        <p className="text-gray-400 text-xs mt-2">Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;