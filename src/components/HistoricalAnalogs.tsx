import React from 'react';
import { History, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

interface HistoricalAnalogsProps {
  analysisResults: any;
}

const HistoricalAnalogs: React.FC<HistoricalAnalogsProps> = ({ analysisResults }) => {
  // Mock historical similar events
  const historicalEvents = [
    {
      date: new Date('2023-11-15T08:30:00Z'),
      type: 'Halo CME',
      velocity: 1180,
      intensity: 7.8,
      earthImpact: true,
      similarity: 94,
      consequences: ['G3 Geomagnetic Storm', 'GPS disruption', 'Power grid fluctuations'],
      duration: '18 hours'
    },
    {
      date: new Date('2023-09-22T14:15:00Z'),
      type: 'Partial Halo CME',
      velocity: 1320,
      intensity: 8.5,
      earthImpact: true,
      similarity: 87,
      consequences: ['G4 Geomagnetic Storm', 'Satellite anomalies', 'Radio blackouts'],
      duration: '24 hours'
    },
    {
      date: new Date('2023-07-08T11:45:00Z'),
      type: 'Halo CME',
      velocity: 1095,
      intensity: 6.9,
      earthImpact: false,
      similarity: 82,
      consequences: ['G2 Geomagnetic Storm', 'Minor aurora activity'],
      duration: '12 hours'
    },
    {
      date: new Date('2023-05-03T16:20:00Z'),
      type: 'Full Halo CME',
      velocity: 1450,
      intensity: 9.2,
      earthImpact: true,
      similarity: 78,
      consequences: ['G5 Geomagnetic Storm', 'Widespread power outages', 'Aviation rerouting'],
      duration: '36 hours'
    }
  ];

  if (!analysisResults?.cmeDetected) {
    return (
      <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-purple-500/20 p-6">
        <div className="flex items-center gap-3 mb-4">
          <History className="w-6 h-6 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Historical Analogs</h2>
        </div>
        <div className="text-center text-slate-400 py-8">
          <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No CME detected</p>
          <p className="text-sm mt-1">Historical comparison unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-purple-500/20 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <History className="w-6 h-6 text-amber-400" />
          <TrendingUp className="w-4 h-4 absolute -top-1 -right-1 text-blue-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Historical Analogs</h2>
        <div className="ml-auto text-sm text-slate-300">
          Similar events from past 12 months
        </div>
      </div>

      <div className="space-y-4">
        {historicalEvents.map((event, index) => (
          <div 
            key={index}
            className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30 hover:border-amber-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="text-lg font-bold text-amber-400">
                  {event.similarity}%
                </div>
                <div>
                  <div className="font-semibold text-white">{event.type}</div>
                  <div className="text-sm text-slate-300">
                    {format(event.date, 'PPP p')}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-300">Velocity</div>
                <div className="font-medium text-blue-400">{event.velocity} km/s</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <div className="text-sm text-slate-300">Intensity</div>
                <div className={`font-bold ${
                  event.intensity > 8 ? 'text-red-400' : 
                  event.intensity > 6 ? 'text-orange-400' : 'text-yellow-400'
                }`}>
                  {event.intensity}/10
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-slate-300">Earth Impact</div>
                <div className={`font-bold ${event.earthImpact ? 'text-red-400' : 'text-emerald-400'}`}>
                  {event.earthImpact ? 'Yes' : 'No'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-slate-300">Duration</div>
                <div className="font-bold text-purple-400">{event.duration}</div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-3">
              <div className="text-sm font-medium text-slate-300 mb-2">Observed Consequences:</div>
              <div className="flex flex-wrap gap-2">
                {event.consequences.map((consequence, idx) => (
                  <span 
                    key={idx}
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      consequence.includes('G5') || consequence.includes('outages') 
                        ? 'bg-red-500/20 text-red-400'
                        : consequence.includes('G4') || consequence.includes('G3')
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {consequence}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Similarity Analysis */}
      <div className="mt-6 p-4 bg-gradient-to-r from-amber-900/20 to-orange-900/20 rounded-lg border border-amber-500/20">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h4 className="text-sm font-medium text-amber-400">Pattern Analysis</h4>
        </div>
        <div className="grid grid-cols-2 gap-4 text-xs text-slate-300">
          <div>
            <div className="font-medium text-white mb-1">Most Similar Event:</div>
            <div>{format(historicalEvents[0].date, 'PP')} - {historicalEvents[0].similarity}% match</div>
          </div>
          <div>
            <div className="font-medium text-white mb-1">Expected Outcome:</div>
            <div>Based on historical patterns, {historicalEvents[0].consequences[0]} likely</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoricalAnalogs;