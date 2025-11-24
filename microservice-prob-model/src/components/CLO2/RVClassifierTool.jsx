import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

const RVClassifierTool = () => {
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const metrics = [
    {
      id: 1,
      name: 'Number of HTTP 500 errors per minute',
      correctAnswer: 'discrete',
      explanation: 'Counts are discrete - you can have 0, 1, 2, 3... errors but not 2.5 errors.',
      context: 'Error monitoring system'
    },
    {
      id: 2,
      name: 'CPU utilization percentage',
      correctAnswer: 'continuous',
      explanation: 'Can take any value between 0 and 100 (e.g., 45.7%, 82.3%). Continuous measurement.',
      context: 'Server monitoring'
    },
    {
      id: 3,
      name: 'Time between consecutive API requests',
      correctAnswer: 'continuous',
      explanation: 'Inter-arrival time can be any positive real number (e.g., 15.7ms, 234.2ms). Typically exponential distribution.',
      context: 'API gateway logs'
    },
    {
      id: 4,
      name: 'Number of active database connections',
      correctAnswer: 'discrete',
      explanation: 'Connection count is discrete integer values: 0, 1, 2, 3... connections.',
      context: 'Database pool monitoring'
    },
    {
      id: 5,
      name: 'Memory usage in gigabytes',
      correctAnswer: 'continuous',
      explanation: 'Can take any value in a range (e.g., 2.47 GB, 3.89 GB). Continuous measurement.',
      context: 'Container resource usage'
    },
    {
      id: 6,
      name: 'Service status with uptime duration',
      correctAnswer: 'mixed',
      explanation: 'Discrete states (UP/DOWN) combined with continuous uptime/downtime durations. Classic mixed RV.',
      context: 'Availability monitoring'
    },
    {
      id: 7,
      name: 'Number of microservices in a deployment',
      correctAnswer: 'discrete',
      explanation: 'Count of services is discrete: 5 services, 10 services, not 7.3 services.',
      context: 'Infrastructure configuration'
    },
    {
      id: 8,
      name: 'Response time in milliseconds',
      correctAnswer: 'continuous',
      explanation: 'Can be any positive real value (e.g., 123.45ms, 456.78ms). Often modeled with Normal or Exponential distribution.',
      context: 'Performance monitoring'
    },
    {
      id: 9,
      name: 'Request outcome (success/fail) with response time',
      correctAnswer: 'mixed',
      explanation: 'Discrete outcome (success or fail) plus continuous response time for successful requests.',
      context: 'API monitoring'
    },
    {
      id: 10,
      name: 'Number of requests in queue',
      correctAnswer: 'discrete',
      explanation: 'Queue length is a count: 0, 1, 2, 3... requests. Discrete integer.',
      context: 'Message queue system'
    },
    {
      id: 11,
      name: 'Network latency in microseconds',
      correctAnswer: 'continuous',
      explanation: 'Can be any positive real number. Measured on continuous scale.',
      context: 'Network performance'
    },
    {
      id: 12,
      name: 'Cache hit/miss with retrieval time',
      correctAnswer: 'mixed',
      explanation: 'Discrete outcome (hit=1, miss=0) with continuous retrieval time that differs based on outcome.',
      context: 'Caching system'
    }
  ];

  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState({});

  const handleAnswer = (metricId, answer) => {
    const metric = metrics.find(m => m.id === metricId);
    const isCorrect = answer === metric.correctAnswer;
    
    if (!answers[metricId]) {
      setAnswered(answered + 1);
      if (isCorrect) {
        setScore(score + 1);
      }
    } else if (answers[metricId] !== answer) {
      // Changed answer
      const wasCorrect = answers[metricId] === metric.correctAnswer;
      if (isCorrect && !wasCorrect) {
        setScore(score + 1);
      } else if (!isCorrect && wasCorrect) {
        setScore(score - 1);
      }
    }

    setAnswers({ ...answers, [metricId]: answer });
    setShowResults({ ...showResults, [metricId]: true });
  };

  const resetQuiz = () => {
    setAnswers({});
    setShowResults({});
    setScore(0);
    setAnswered(0);
  };

  const getButtonClass = (metricId, optionType) => {
    const userAnswer = answers[metricId];
    const metric = metrics.find(m => m.id === metricId);
    const isCorrect = metric.correctAnswer === optionType;
    const isSelected = userAnswer === optionType;
    const showResult = showResults[metricId];

    if (!showResult) {
      return isSelected 
        ? 'bg-blue-500 text-white border-blue-600' 
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50';
    }

    if (isSelected && isCorrect) {
      return 'bg-green-500 text-white border-green-600';
    } else if (isSelected && !isCorrect) {
      return 'bg-red-500 text-white border-red-600';
    } else if (isCorrect) {
      return 'bg-green-100 text-green-800 border-green-400';
    } else {
      return 'bg-white text-gray-700 border-gray-300';
    }
  };

  const getIcon = (metricId, optionType) => {
    const userAnswer = answers[metricId];
    const metric = metrics.find(m => m.id === metricId);
    const isCorrect = metric.correctAnswer === optionType;
    const isSelected = userAnswer === optionType;
    const showResult = showResults[metricId];

    if (!showResult || !isSelected) return null;

    return isCorrect 
      ? <CheckCircle2 size={16} className="text-white" />
      : <XCircle size={16} className="text-white" />;
  };

  return (
    <div className="space-y-6">
      <SectionHeader 
        title="Interactive RV Classifier" 
        icon={Target}
        description="Test your understanding! Classify each microservice metric as Discrete, Continuous, or Mixed."
      />

      {/* Score Card */}
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold mb-1">Classification Challenge</h3>
            <p className="text-indigo-100 text-sm">Classify microservice metrics based on their type</p>
          </div>
          <div className="flex gap-6 items-center">
            <div className="text-center">
              <div className="text-4xl font-bold">{score}</div>
              <div className="text-indigo-200 text-sm">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">{answered}</div>
              <div className="text-indigo-200 text-sm">Answered</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">{metrics.length}</div>
              <div className="text-indigo-200 text-sm">Total</div>
            </div>
          </div>
          <button
            onClick={resetQuiz}
            className="px-6 py-2 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
          >
            Reset Quiz
          </button>
        </div>
        {answered === metrics.length && (
          <div className="mt-4 pt-4 border-t border-indigo-400">
            <p className="text-center text-lg">
              <strong>Final Score: {score}/{metrics.length}</strong> 
              {' '}({((score / metrics.length) * 100).toFixed(0)}%)
              {score === metrics.length && ' 🎉 Perfect Score!'}
            </p>
          </div>
        )}
      </Card>

      {/* Questions */}
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <Card key={metric.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">{metric.name}</h4>
                    <p className="text-xs text-gray-500 italic">Context: {metric.context}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {['discrete', 'continuous', 'mixed'].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleAnswer(metric.id, type)}
                      className={`px-4 py-2 rounded-lg border-2 font-medium text-sm transition-all flex items-center gap-2 ${getButtonClass(metric.id, type)}`}
                    >
                      <span className="capitalize">{type}</span>
                      {getIcon(metric.id, type)}
                    </button>
                  ))}
                </div>

                {showResults[metric.id] && (
                  <div className={`p-3 rounded-lg text-sm ${
                    answers[metric.id] === metric.correctAnswer 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-orange-50 border border-orange-200'
                  }`}>
                    <div className="flex items-start gap-2">
                      {answers[metric.id] === metric.correctAnswer ? (
                        <CheckCircle2 size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle size={18} className="text-orange-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className={`font-semibold mb-1 ${
                          answers[metric.id] === metric.correctAnswer ? 'text-green-800' : 'text-orange-800'
                        }`}>
                          {answers[metric.id] === metric.correctAnswer ? 'Correct!' : `Correct answer: ${metric.correctAnswer.toUpperCase()}`}
                        </p>
                        <p className={answers[metric.id] === metric.correctAnswer ? 'text-green-700' : 'text-orange-700'}>
                          {metric.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Learning Summary */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">🎓 Quick Reference Guide</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
              <span className="text-xl">🔢</span> Discrete
            </h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Countable values (integers)</li>
              <li>• Use PMF (Probability Mass Function)</li>
              <li>• Examples: counts, states</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-2 border-purple-300">
            <h4 className="font-bold text-purple-800 mb-2 flex items-center gap-2">
              <span className="text-xl">📏</span> Continuous
            </h4>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Any value in interval</li>
              <li>• Use PDF (Probability Density Function)</li>
              <li>• Examples: time, percentages</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-2 border-pink-300">
            <h4 className="font-bold text-pink-800 mb-2 flex items-center gap-2">
              <span className="text-xl">🔀</span> Mixed
            </h4>
            <ul className="text-sm text-pink-700 space-y-1">
              <li>• Discrete + Continuous components</li>
              <li>• Use both PMF and PDF</li>
              <li>• Examples: state + duration</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default RVClassifierTool;
