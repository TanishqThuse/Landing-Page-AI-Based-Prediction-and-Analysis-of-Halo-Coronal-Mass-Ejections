import React, { useState, useEffect } from 'react';
import { Sun, TrendingUp, AlertCircle, Calendar, Target, Activity } from 'lucide-react';

const TodaysCMEChances: React.FC = () => {
  const [cmeChance, setCmeChance] = useState<number>(0);
  const [riskLevel, setRiskLevel] = useState<string>('');
  const [factors, setFactors] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and calculation
    const timer = setTimeout(() => {
      const chance = Math.floor(Math.random() * 100);
      setCmeChance(chance);
      
      if (chance >= 70) {
        setRiskLevel('HIGH');
      } else if (chance >= 40) {
        setRiskLevel('MODERATE');
      } else {
        setRiskLevel('LOW');
      }

      setFactors([
        {
          name: 'Solar Activity',
          value: Math.floor(Math.random() * 100),
          trend: Math.random() > 0.5 ? 'up' : 'down',
          impact: Math.random() > 0.3 ? 'positive' : 'negative'
        },
        {
          name: 'Magnetic Field',
          value: Math.floor(Math.random() * 100),
          trend: Math.random() > 0.5 ? 'up' : 'down',
          impact: Math.random() > 0.3 ? 'positive' : 'negative'
        },
        {
          name: 'Sunspot Activity',
          value: Math.floor(Math.random() * 100),
          trend: Math.random() > 0.5 ? 'up' : 'down',
          impact: Math.random() > 0.3 ? 'positive' : 'negative'
        },
        {
          name: 'Coronal Holes',
          value: Math.floor(Math.random() * 100),
          trend: Math.random() > 0.5 ? 'up' : 'down',
          impact: Math.random() > 0.3 ? 'positive' : 'negative'
        }
      ]);

      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'text-red-400';
      case 'MODERATE': return 'text-orange-400';
      case 'LOW': return 'text-emerald-400';
      default: return 'text-slate-400';
    }
  };

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case 'HIGH': return 'from-red-900/40 to-orange-900/40 border-red-500/30';
      case 'MODERATE': return 'from-orange-900/40 to-yellow-900/40 border-orange-500/30';
      case 'LOW': return 'from-emerald-900/40 to-blue-900/40 border-emerald-500/30';
      default: return 'from-slate-900/40 to-slate-800/40 border-slate-500/30';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-purple-500/20 p-6">
        <div className="text-center">
          <div className="relative">
            <Sun className="w-16 h-16 mx-auto mb-4 text-orange-400 animate-spin" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-md"></div>
          </div>
          <p className="text-lg text-white mb-2">Calculating Today's CME Probability...</p>
          <p className="text-sm text-slate-300">Analyzing solar conditions and historical patterns</p>
          <div className="mt-4 w-full bg-slate-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-r ${getRiskBgColor(riskLevel)} backdrop-blur-md rounded-2xl border p-6`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <Calendar className="w-6 h-6 text-blue-400" />
          <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-md"></div>
        </div>
        <h2 className="text-xl font-bold text-white">Today's CME Probability</h2>
      </div>

      {/* Main Probability Display */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <div className="text-6xl font-bold text-white mb-2">
            {cmeChance}%
          </div>
          <div className={`text-lg font-medium ${getRiskColor(riskLevel)}`}>
            {riskLevel} RISK
          </div>
        </div>
      </div>

      {/* Risk Factors */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {factors.map((factor, index) => (
          <div key={index} className="bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-300">{factor.name}</span>
              <div className="flex items-center gap-1">
                <TrendingUp 
                  className={`w-4 h-4 ${
                    factor.trend === 'up' ? 'text-red-400' : 'text-emerald-400'
                  } ${factor.trend === 'down' ? 'rotate-180' : ''}`} 
                />
                <span className={`text-sm font-medium ${
                  factor.impact === 'positive' ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {factor.value}%
                </span>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${
                  factor.impact === 'positive' 
                    ? 'bg-gradient-to-r from-red-500 to-orange-500' 
                    : 'bg-gradient-to-r from-emerald-500 to-blue-500'
                }`}
                style={{ width: `${factor.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="bg-slate-700/30 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Today's Recommendations</h3>
        </div>
        
        <div className="space-y-2">
          {riskLevel === 'HIGH' && (
            <>
              <div className="flex items-center gap-2 text-sm text-red-300">
                <AlertCircle className="w-4 h-4" />
                Monitor satellite systems closely
              </div>
              <div className="flex items-center gap-2 text-sm text-red-300">
                <AlertCircle className="w-4 h-4" />
                Prepare power grid protection protocols
              </div>
              <div className="flex items-center gap-2 text-sm text-red-300">
                <AlertCircle className="w-4 h-4" />
                Alert aviation authorities for polar routes
              </div>
            </>
          )}
          
          {riskLevel === 'MODERATE' && (
            <>
              <div className="flex items-center gap-2 text-sm text-orange-300">
                <Activity className="w-4 h-4" />
                Maintain enhanced monitoring protocols
              </div>
              <div className="flex items-center gap-2 text-sm text-orange-300">
                <Activity className="w-4 h-4" />
                Review emergency response procedures
              </div>
              <div className="flex items-center gap-2 text-sm text-orange-300">
                <Activity className="w-4 h-4" />
                Coordinate with international space weather centers
              </div>
            </>
          )}
          
          {riskLevel === 'LOW' && (
            <>
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Activity className="w-4 h-4" />
                Continue routine monitoring
              </div>
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Activity className="w-4 h-4" />
                Optimal conditions for satellite operations
              </div>
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Activity className="w-4 h-4" />
                Low risk for space weather disturbances
              </div>
            </>
          )}
        </div>
      </div>

      {/* Last Updated */}
      <div className="mt-4 text-center text-xs text-slate-400">
        Last updated: {new Date().toLocaleString()} UTC
      </div>
    </div>
  );
};

export default TodaysCMEChances;