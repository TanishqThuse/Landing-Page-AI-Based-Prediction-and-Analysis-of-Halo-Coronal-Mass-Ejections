import React from 'react';
import CMEEventInput from './CMEEventInput';
import { RefreshCcw } from 'lucide-react';

interface CMEAnalysisControlsProps {
  onSubmit: (date: Date) => void;
  isAnalysisCompleted: boolean;
  onReset: () => void;
}

const CMEAnalysisControls: React.FC<CMEAnalysisControlsProps> = ({ onSubmit, isAnalysisCompleted, onReset }) => {
  return (
    <div className="space-y-4">
      <CMEEventInput 
        onSubmit={onSubmit} 
        isAnalysisCompleted={isAnalysisCompleted} 
      />

      {/* This button appears ONLY when analysis is complete, allowing the user to reset the selection lock */}
      {isAnalysisCompleted && (
        <button
          onClick={onReset}
          className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-xl"
        >
          <RefreshCcw className="w-5 h-5" />
          Select New Date / Reset Analysis
        </button>
      )}
    </div>
  );
};

export default CMEAnalysisControls;