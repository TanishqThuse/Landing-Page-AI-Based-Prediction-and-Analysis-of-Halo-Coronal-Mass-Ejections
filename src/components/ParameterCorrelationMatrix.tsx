import React from 'react';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';

interface ParameterCorrelationMatrixProps {
  selectedDate: Date;
}

const ParameterCorrelationMatrix: React.FC<ParameterCorrelationMatrixProps> = ({ selectedDate }) => {
  const parameters = ['Density', 'Temperature', 'Velocity', 'Alpha/Proton', 'Anisotropy', 'Z-Score'];
  
  // Generate correlation matrix data
  const correlationData = parameters.map((param1, i) => 
    parameters.map((param2, j) => {
      if (i === j) return 1.0;
      if (i > j) return null; // Only show upper triangle
      
      // Simulate realistic correlations
      const correlations = {
        'Density-Temperature': 0.73,
        'Density-Velocity': -0.45,
        'Density-Alpha/Proton': 0.62,
        'Density-Anisotropy': 0.38,
        'Density-Z-Score': 0.89,
        'Temperature-Velocity': -0.28,
        'Temperature-Alpha/Proton': 0.55,
        'Temperature-Anisotropy': 0.41,
        'Temperature-Z-Score': 0.67,
        'Velocity-Alpha/Proton': -0.33,
        'Velocity-Anisotropy': -0.52,
        'Velocity-Z-Score': -0.39,
        'Alpha/Proton-Anisotropy': 0.48,
        'Alpha/Proton-Z-Score': 0.71,
        'Anisotropy-Z-Score': 0.44
      };
      
      const key = `${param1}-${param2}`;
      return correlations[key as keyof typeof correlations] || (Math.random() * 2 - 1);
    })
  );

  const getCorrelationColor = (value: number | null) => {
    if (value === null) return 'bg-transparent';
    if (value === 1.0) return 'bg-white';
    
    const abs = Math.abs(value);
    if (abs > 0.7) return value > 0 ? 'bg-red-500' : 'bg-blue-500';
    if (abs > 0.5) return value > 0 ? 'bg-red-400' : 'bg-blue-400';
    if (abs > 0.3) return value > 0 ? 'bg-red-300' : 'bg-blue-300';
    return 'bg-slate-600';
  };

  const getTextColor = (value: number | null) => {
    if (value === null) return '';
    const abs = Math.abs(value);
    return abs > 0.5 ? 'text-white' : 'text-slate-800';
  };

  return (
    <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-purple-500/20 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <BarChart3 className="w-6 h-6 text-purple-400" />
          <Activity className="w-4 h-4 absolute -top-1 -right-1 text-blue-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Parameter Correlation Matrix</h2>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Header */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            <div></div>
            {parameters.map((param, index) => (
              <div key={index} className="text-xs text-slate-300 text-center font-medium p-2">
                {param}
              </div>
            ))}
          </div>

          {/* Matrix */}
          {parameters.map((param1, i) => (
            <div key={i} className="grid grid-cols-7 gap-1 mb-1">
              <div className="text-xs text-slate-300 font-medium p-2 text-right">
                {param1}
              </div>
              {parameters.map((param2, j) => (
                <div
                  key={j}
                  className={`h-12 w-full rounded ${getCorrelationColor(correlationData[i][j])} 
                    flex items-center justify-center text-xs font-medium transition-all hover:scale-105
                    ${getTextColor(correlationData[i][j])}`}
                >
                  {correlationData[i][j] !== null && correlationData[i][j]?.toFixed(2)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span className="text-xs text-slate-300">Strong Negative</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-600 rounded"></div>
          <span className="text-xs text-slate-300">Weak</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span className="text-xs text-slate-300">Strong Positive</span>
        </div>
      </div>

      {/* Key Insights */}
      <div className="mt-4 p-4 bg-slate-700/30 rounded-lg">
        <h4 className="text-sm font-medium text-purple-400 mb-2">Key Correlations During CME Events</h4>
        <div className="grid grid-cols-2 gap-4 text-xs text-slate-300">
          <div>• Density ↔ Z-Score: 0.89 (Strong)</div>
          <div>• Temperature ↔ Density: 0.73 (Strong)</div>
          <div>• Alpha/Proton ↔ Z-Score: 0.71 (Strong)</div>
          <div>• Velocity ↔ Anisotropy: -0.52 (Moderate)</div>
        </div>
      </div>
    </div>
  );
};

export default ParameterCorrelationMatrix;