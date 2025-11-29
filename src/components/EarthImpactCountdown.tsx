import React, { useState, useEffect } from 'react';
import { Clock, Target, AlertTriangle, Globe } from 'lucide-react';

interface EarthImpactCountdownProps {
  analysisResults: any;
}

const EarthImpactCountdown: React.FC<EarthImpactCountdownProps> = ({ analysisResults }) => {
  const [timeRemaining, setTimeRemaining] = useState<any>(null);

  useEffect(() => {
    if (analysisResults?.cmeDetected && analysisResults?.estimatedArrival) {
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const arrival = new Date(analysisResults.estimatedArrival).getTime();
        const difference = arrival - now;

        if (difference > 0) {
          const hours = Math.floor(difference / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((difference % (1000 * 60)) / 1000);

          setTimeRemaining({ hours, minutes, seconds });
        } else {
          setTimeRemaining(null);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [analysisResults]);

  if (!analysisResults?.cmeDetected || !timeRemaining) {
    return (
      <div className="bg-slate-800/40 backdrop-blur-md rounded-xl border border-purple-500/20 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-blue-400" />
          <h3 className="text-sm font-semibold text-white">Earth Impact Timer</h3>
        </div>
        <div className="text-center text-slate-400 py-4">
          <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No active CME threat</p>
        </div>
      </div>
    );
  }

  const isUrgent = timeRemaining.hours < 6;

  return (
    <div className={`bg-gradient-to-r ${
      isUrgent 
        ? 'from-red-900/40 to-orange-900/40 border-red-500/30' 
        : 'from-orange-900/40 to-yellow-900/40 border-orange-500/30'
    } backdrop-blur-md rounded-xl border p-4`}>
      <div className="flex items-center gap-2 mb-3">
        <div className="relative">
          <Target className={`w-5 h-5 ${isUrgent ? 'text-red-400' : 'text-orange-400'}`} />
          {isUrgent && <div className="absolute inset-0 bg-red-400/20 rounded-full blur-md animate-pulse"></div>}
        </div>
        <h3 className="text-sm font-semibold text-white">Earth Impact Countdown</h3>
        {isUrgent && <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />}
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <div className="text-center">
          <div className={`text-2xl font-bold ${isUrgent ? 'text-red-400' : 'text-orange-400'}`}>
            {timeRemaining.hours.toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-slate-300">Hours</div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${isUrgent ? 'text-red-400' : 'text-orange-400'}`}>
            {timeRemaining.minutes.toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-slate-300">Minutes</div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${isUrgent ? 'text-red-400' : 'text-orange-400'}`}>
            {timeRemaining.seconds.toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-slate-300">Seconds</div>
        </div>
      </div>

      <div className="text-center">
        <div className={`text-xs font-medium ${isUrgent ? 'text-red-300' : 'text-orange-300'}`}>
          {isUrgent ? 'IMMINENT IMPACT' : 'ESTIMATED ARRIVAL'}
        </div>
        <div className="text-xs text-slate-400 mt-1">
          {new Date(analysisResults.estimatedArrival).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default EarthImpactCountdown;