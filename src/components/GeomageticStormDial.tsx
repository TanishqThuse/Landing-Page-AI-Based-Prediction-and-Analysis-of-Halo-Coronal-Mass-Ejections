import React, { useEffect, useRef } from 'react';
import { Zap, Shield, AlertTriangle } from 'lucide-react';

interface GeomagneticStormDialProps {
  analysisResults: any;
}

const GeomagneticStormDial: React.FC<GeomagneticStormDialProps> = ({ analysisResults }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stormLevels = [
    { level: 'G1', label: 'Minor', color: '#10b981', range: [0, 2] },
    { level: 'G2', label: 'Moderate', color: '#f59e0b', range: [2, 4] },
    { level: 'G3', label: 'Strong', color: '#f97316', range: [4, 6] },
    { level: 'G4', label: 'Severe', color: '#ef4444', range: [6, 8] },
    { level: 'G5', label: 'Extreme', color: '#dc2626', range: [8, 10] }
  ];

  const getCurrentStormLevel = () => {
    if (!analysisResults?.cmeDetected) return { level: 'G0', label: 'Quiet', color: '#64748b', intensity: 0 };
    
    const intensity = analysisResults.intensity || 0;
    const stormLevel = stormLevels.find(level => 
      intensity >= level.range[0] && intensity < level.range[1]
    ) || stormLevels[stormLevels.length - 1];
    
    return { ...stormLevel, intensity };
  };

  useEffect(() => {
    drawDial();
  }, [analysisResults]);

  const drawDial = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw storm level segments
    const startAngle = Math.PI * 1.25; // Start from bottom left
    const endAngle = Math.PI * 1.75; // End at bottom right
    const totalAngle = endAngle - startAngle;
    const segmentAngle = totalAngle / stormLevels.length;

    stormLevels.forEach((level, index) => {
      const segmentStart = startAngle + (index * segmentAngle);
      const segmentEnd = segmentStart + segmentAngle;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius - 10, segmentStart, segmentEnd);
      ctx.arc(centerX, centerY, radius - 30, segmentEnd, segmentStart, true);
      ctx.closePath();
      ctx.fillStyle = level.color;
      ctx.fill();

      // Add level labels
      const labelAngle = segmentStart + segmentAngle / 2;
      const labelRadius = radius - 20;
      const labelX = centerX + Math.cos(labelAngle) * labelRadius;
      const labelY = centerY + Math.sin(labelAngle) * labelRadius;

      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(level.level, labelX, labelY);
    });

    // Draw needle
    const currentLevel = getCurrentStormLevel();
    const needleAngle = startAngle + (currentLevel.intensity / 10) * totalAngle;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(
      centerX + Math.cos(needleAngle) * (radius - 35),
      centerY + Math.sin(needleAngle) * (radius - 35)
    );
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  };

  const currentLevel = getCurrentStormLevel();

  return (
    <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl border border-purple-500/20 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative">
          <Shield className="w-6 h-6 text-purple-400" />
          <Zap className="w-4 h-4 absolute -top-1 -right-1 text-yellow-400" />
        </div>
        <h2 className="text-xl font-bold text-white">Geomagnetic Storm Intensity</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex justify-center">
          <canvas
            ref={canvasRef}
            width={200}
            height={200}
            className="max-w-full h-auto"
          />
        </div>

        <div className="space-y-4">
          <div className="text-center">
            <div 
              className="text-4xl font-bold mb-2"
              style={{ color: currentLevel.color }}
            >
              {currentLevel.level}
            </div>
            <div className="text-lg text-white font-medium">
              {currentLevel.label}
            </div>
            <div className="text-sm text-slate-300">
              Intensity: {currentLevel.intensity.toFixed(1)}/10
            </div>
          </div>

          <div className="bg-slate-700/30 rounded-lg p-4">
            <h4 className="text-sm font-medium text-purple-400 mb-3">Expected Effects</h4>
            <div className="space-y-2 text-xs text-slate-300">
              {currentLevel.level === 'G0' && (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    Normal space weather conditions
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    No significant impacts expected
                  </div>
                </>
              )}
              {(currentLevel.level === 'G1' || currentLevel.level === 'G2') && (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    Minor power grid fluctuations
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    Spacecraft operations may be affected
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    Aurora visible at high latitudes
                  </div>
                </>
              )}
              {(currentLevel.level === 'G3' || currentLevel.level === 'G4') && (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Power systems voltage corrections required
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    Satellite navigation degraded
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    HF radio propagation sporadic
                  </div>
                </>
              )}
              {currentLevel.level === 'G5' && (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    Widespread power system problems
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    Satellite navigation severely degraded
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    HF radio propagation impossible
                  </div>
                </>
              )}
            </div>
          </div>

          {analysisResults?.cmeDetected && (
            <div className="bg-gradient-to-r from-red-900/20 to-orange-900/20 rounded-lg border border-red-500/20 p-3">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="text-sm font-medium text-red-400">Storm Warning</span>
              </div>
              <p className="text-xs text-slate-300">
                Geomagnetic storm conditions expected. Monitor critical infrastructure and 
                implement protective measures as necessary.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeomagneticStormDial;