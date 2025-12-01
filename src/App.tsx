import React, { useState } from 'react';
import { Sun, Activity, Brain, Bell, BarChart3, Target, Award, TrendingUp, Zap } from 'lucide-react';
import Dashboard from './components/Dashboard';
import CMEAnalysisControls from './components/CMEAnalysisControls'; 
import LastCMEDetails from './components/LastCMEDetails';
import GraphsSection from './components/GraphsSection';
import GeminiAnalysis from './components/GeminiAnalysis';
import RealTimeAlerts from './components/RealTimeAlerts';
import ModelComparison from './components/ModelComparison';
import ParkerSpiralVisualization from './components/ParkerSpiralVisualization';
import TechnicalDetails from './components/TechnicalDetails';
import TodaysCMEChances from './components/TodaysCMEChances';
import EarthImpactCountdown from './components/EarthImpactCountdown';
import ParameterCorrelationMatrix from './components/ParameterCorrelationMatrix';
import GeomagneticStormDial from './components/GeomageticStormDial';
import HistoricalAnalogs from './components/HistoricalAnalogs';
import ROCCurveComparison from './components/ROCCurveComparison';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  const [analysisCompleted, setAnalysisCompleted] = useState(false); 

  const handleDateTimeSubmit = (date: Date) => {
    if (analysisCompleted) return; 

    setSelectedDate(date);
    // Simulate analysis results
    setAnalysisResults({
      cmeDetected: Math.random() > 0.35,
      confidence: Math.random() * 100,
      intensity: Math.random() * 10,
      estimatedArrival: new Date(date.getTime() + (6 + Math.random() * 2) * 60 * 60 * 1000),
      angularWidth: 90 + Math.random() * 270,
      velocity: 300 + Math.random() * 1200,
      type: ['Partial', 'Halo', 'Full Halo'][Math.floor(Math.random() * 3)]
    });

    setAnalysisCompleted(true);
  };

  // NEW: Explicit reset function
  const resetAnalysis = () => {
      setAnalysisResults(null);
      setAnalysisCompleted(false);
  };
  
  // FIX: Simplified tab change to STOP unwanted resets (retains analysis results when switching tabs)
  const handleTabChange = (tabId: string) => {
      setActiveTab(tabId);
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'gemini', label: 'AI Analysis', icon: Brain },
    { id: 'alerts', label: 'Live Alerts', icon: Bell },
    { id: 'analysis', label: 'Event Analysis', icon: BarChart3 },
    { id: 'prediction', label: 'Prediction Module', icon: Target },
    { id: 'validation', label: 'Model Validation', icon: Award },
    { id: 'comparison', label: 'Model Comparison', icon: BarChart3 },
    { id: 'trajectory', label: 'Parker Spiral', icon: TrendingUp },
    { id: 'technical', label: 'Technical Details', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated background stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-900/40 to-slate-900"></div>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-slate-800/30 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Sun className="w-8 h-8 text-orange-400 animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-md"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
                    Aditya-L1 Advanced CME Detection & Prevention System
                  </h1>
                  <p className="text-sm text-slate-300">SWIS-ASPEX Payload • AI-Powered Space Weather Protection</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <img 
                    src="https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop" 
                    alt="Solarithm" 
                    className="w-8 h-8 rounded-full object-cover border border-emerald-400/30"
                  />
                  <span className="text-sm font-medium">Solarithm</span>
                </div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 bg-slate-800/30 backdrop-blur-md rounded-xl p-2 border border-purple-500/20">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Controls */}
            <div className="lg:col-span-1 space-y-6">
              <TodaysCMEChances />
              <EarthImpactCountdown analysisResults={analysisResults} />
              
              {/* Using the new CMEAnalysisControls wrapper */}
              <CMEAnalysisControls 
                onSubmit={handleDateTimeSubmit} 
                isAnalysisCompleted={analysisCompleted} 
                onReset={resetAnalysis} // Pass the new explicit reset function
              />
              {activeTab === 'alerts' ? <RealTimeAlerts /> : <LastCMEDetails />}
            </div>

            {/* Right Column - Dynamic Content */}
            <div className="lg:col-span-2">
              {activeTab === 'dashboard' && (
                <Dashboard 
                  selectedDate={selectedDate}
                  analysisResults={analysisResults}
                />
              )}
              {activeTab === 'gemini' && (
                <GeminiAnalysis 
                  selectedDate={selectedDate}
                  analysisResults={analysisResults}
                />
              )}
              {activeTab === 'alerts' && (
                <div className="space-y-6">
                  <Dashboard 
                    selectedDate={selectedDate}
                    analysisResults={analysisResults}
                  />
                </div>
              )}
              {activeTab === 'analysis' && (
                <div className="space-y-6">
                  <ParameterCorrelationMatrix selectedDate={selectedDate} />
                  <HistoricalAnalogs analysisResults={analysisResults} />
                </div>
              )}
              {activeTab === 'prediction' && (
                <div className="space-y-6">
                  <GeomagneticStormDial analysisResults={analysisResults} />
                  <Dashboard 
                    selectedDate={selectedDate}
                    analysisResults={analysisResults}
                  />
                </div>
              )}
              {activeTab === 'validation' && (
                <div className="space-y-6">
                  <ROCCurveComparison />
                  <ModelComparison />
                </div>
              )}
              {activeTab === 'comparison' && <ModelComparison />}
              {activeTab === 'trajectory' && (
                <ParkerSpiralVisualization analysisResults={analysisResults} />
              )}
              {activeTab === 'technical' && <TechnicalDetails />}
            </div>
          </div>

          {/* Graphs Section */}
          {(activeTab === 'dashboard' || activeTab === 'gemini' || activeTab === 'analysis') && (
            <div className="mt-8">
              <GraphsSection selectedDate={selectedDate} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

// import React, { useState } from 'react';
// import { Calendar, Clock, Activity, AlertTriangle, TrendingUp, Zap, Sun, Satellite, Brain, Bell, BarChart3, Target, Award } from 'lucide-react';
// import Dashboard from './components/Dashboard';
// import CMEEventInput from './components/CMEEventInput';
// import LastCMEDetails from './components/LastCMEDetails';
// import GraphsSection from './components/GraphsSection';
// import GeminiAnalysis from './components/GeminiAnalysis';
// import RealTimeAlerts from './components/RealTimeAlerts';
// import ModelComparison from './components/ModelComparison';
// import ParkerSpiralVisualization from './components/ParkerSpiralVisualization';
// import TechnicalDetails from './components/TechnicalDetails';
// import TodaysCMEChances from './components/TodaysCMEChances';
// import EarthImpactCountdown from './components/EarthImpactCountdown';
// import ParameterCorrelationMatrix from './components/ParameterCorrelationMatrix';
// import GeomagneticStormDial from './components/GeomageticStormDial';
// import HistoricalAnalogs from './components/HistoricalAnalogs';
// import ROCCurveComparison from './components/ROCCurveComparison';

// function App() {
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
//   const [analysisResults, setAnalysisResults] = useState<any>(null);
//   const [activeTab, setActiveTab] = useState<string>('dashboard');
  
//   // NEW STATE: Tracks if an analysis has been completed for the current session
//   const [analysisCompleted, setAnalysisCompleted] = useState(false); 

//   const handleDateTimeSubmit = (date: Date) => {
//     // Prevent re-submission if analysis is already completed
//     if (analysisCompleted) return; 

//     setSelectedDate(date);
//     // Simulate analysis results
//     setAnalysisResults({
//       cmeDetected: Math.random() > 0.35, // Increased from 0.7 to 0.35 for ~65% CME detection rate
//       confidence: Math.random() * 100,
//       intensity: Math.random() * 10,
//       estimatedArrival: new Date(date.getTime() + (6 + Math.random() * 2) * 60 * 60 * 1000),
//       angularWidth: 90 + Math.random() * 270,
//       velocity: 300 + Math.random() * 1200,
//       type: ['Partial', 'Halo', 'Full Halo'][Math.floor(Math.random() * 3)]
//     });

//     // REQUEST 1: Set completion flag to disable further submissions
//     setAnalysisCompleted(true);
//   };

//   const handleTabChange = (tabId: string) => {
//     // Only reset the analysis flag if the tab is actually changing
//     if (activeTab !== tabId) {
//         setActiveTab(tabId);
//         // REQUEST 1: Resetting analysis lock state on tab switch
//         setAnalysisCompleted(false);
//         // Clear results to ensure the next tab's analysis relies on a fresh run
//         setAnalysisResults(null); 
//     }
//   };


//   const tabs = [
//     { id: 'dashboard', label: 'Dashboard', icon: Activity },
//     { id: 'gemini', label: 'AI Analysis', icon: Brain },
//     { id: 'alerts', label: 'Live Alerts', icon: Bell },
//     { id: 'analysis', label: 'Event Analysis', icon: BarChart3 },
//     { id: 'prediction', label: 'Prediction Module', icon: Target },
//     { id: 'validation', label: 'Model Validation', icon: Award },
//     { id: 'comparison', label: 'Model Comparison', icon: BarChart3 },
//     { id: 'trajectory', label: 'Parker Spiral', icon: TrendingUp },
//     { id: 'technical', label: 'Technical Details', icon: Zap }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//       {/* Animated background stars */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-900/40 to-slate-900"></div>
//         {[...Array(50)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//               animationDuration: `${2 + Math.random() * 3}s`
//             }}
//           />
//         ))}
//       </div>

//       <div className="relative z-10">
//         {/* Header */}
//         <header className="bg-slate-800/30 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
//           <div className="container mx-auto px-6 py-4">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="relative">
//                   <Sun className="w-8 h-8 text-orange-400 animate-spin" style={{ animationDuration: '20s' }} />
//                   <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-md"></div>
//                 </div>
//                 <div>
//                   <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
//                     Aditya-L1 Advanced CME Detection & Prevention System
//                   </h1>
//                   <p className="text-sm text-slate-300">SWIS-ASPEX Payload • AI-Powered Space Weather Protection</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <div className="flex items-center gap-3 text-emerald-400">
//                   <img 
//                     src="https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop" 
//                     alt="Solarithm" 
//                     className="w-8 h-8 rounded-full object-cover border border-emerald-400/30"
//                   />
//                   <span className="text-sm font-medium">Solarithm</span>
//                 </div>
//                 <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Main Content */}
//         <main className="container mx-auto px-6 py-8">
//           {/* Navigation Tabs */}
//           <div className="mb-8">
//             <div className="flex flex-wrap gap-2 bg-slate-800/30 backdrop-blur-md rounded-xl p-2 border border-purple-500/20">
//               {tabs.map((tab) => {
//                 const IconComponent = tab.icon;
//                 return (
//                   <button
//                     key={tab.id}
//                     onClick={() => handleTabChange(tab.id)}
//                     className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
//                       activeTab === tab.id
//                         ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
//                         : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
//                     }`}
//                   >
//                     <IconComponent className="w-4 h-4" />
//                     {tab.label}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Left Column - Controls */}
//             <div className="lg:col-span-1 space-y-6">
//               <TodaysCMEChances />
//               <EarthImpactCountdown analysisResults={analysisResults} />
//               {/* Passed the new state to CMEEventInput */}
//               <CMEEventInput onSubmit={handleDateTimeSubmit} isAnalysisCompleted={analysisCompleted} />
//               {activeTab === 'alerts' ? <RealTimeAlerts /> : <LastCMEDetails />}
//             </div>

//             {/* Right Column - Dynamic Content */}
//             <div className="lg:col-span-2">
//               {activeTab === 'dashboard' && (
//                 <Dashboard 
//                   selectedDate={selectedDate}
//                   analysisResults={analysisResults}
//                 />
//               )}
//               {activeTab === 'gemini' && (
//                 <GeminiAnalysis 
//                   selectedDate={selectedDate}
//                   analysisResults={analysisResults}
//                 />
//               )}
//               {activeTab === 'alerts' && (
//                 <div className="space-y-6">
//                   <Dashboard 
//                     selectedDate={selectedDate}
//                     analysisResults={analysisResults}
//                   />
//                 </div>
//               )}
//               {activeTab === 'analysis' && (
//                 <div className="space-y-6">
//                   <ParameterCorrelationMatrix selectedDate={selectedDate} />
//                   <HistoricalAnalogs analysisResults={analysisResults} />
//                 </div>
//               )}
//               {activeTab === 'prediction' && (
//                 <div className="space-y-6">
//                   <GeomagneticStormDial analysisResults={analysisResults} />
//                   <Dashboard 
//                     selectedDate={selectedDate}
//                     analysisResults={analysisResults}
//                   />
//                 </div>
//               )}
//               {activeTab === 'validation' && (
//                 <div className="space-y-6">
//                   <ROCCurveComparison />
//                   <ModelComparison />
//                 </div>
//               )}
//               {activeTab === 'comparison' && <ModelComparison />}
//               {activeTab === 'trajectory' && (
//                 <ParkerSpiralVisualization analysisResults={analysisResults} />
//               )}
//               {activeTab === 'technical' && <TechnicalDetails />}
//             </div>
//           </div>

//           {/* Graphs Section */}
//           {(activeTab === 'dashboard' || activeTab === 'gemini' || activeTab === 'analysis') && (
//             <div className="mt-8">
//               <GraphsSection selectedDate={selectedDate} />
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;

// // import React, { useState } from 'react';
// // import { Calendar, Clock, Activity, AlertTriangle, TrendingUp, Zap, Sun, Satellite, Brain, Bell, BarChart3, Target, Award } from 'lucide-react';
// // import Dashboard from './components/Dashboard';
// // import CMEEventInput from './components/CMEEventInput';
// // import LastCMEDetails from './components/LastCMEDetails';
// // import GraphsSection from './components/GraphsSection';
// // import GeminiAnalysis from './components/GeminiAnalysis';
// // import RealTimeAlerts from './components/RealTimeAlerts';
// // import ModelComparison from './components/ModelComparison';
// // import ParkerSpiralVisualization from './components/ParkerSpiralVisualization';
// // import TechnicalDetails from './components/TechnicalDetails';
// // import TodaysCMEChances from './components/TodaysCMEChances';
// // import EarthImpactCountdown from './components/EarthImpactCountdown';
// // import ParameterCorrelationMatrix from './components/ParameterCorrelationMatrix';
// // import GeomagneticStormDial from './components/GeomageticStormDial';
// // import HistoricalAnalogs from './components/HistoricalAnalogs';
// // import ROCCurveComparison from './components/ROCCurveComparison';

// // function App() {
// //   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
// //   const [analysisResults, setAnalysisResults] = useState<any>(null);
// //   const [activeTab, setActiveTab] = useState<string>('dashboard');

// //   const handleDateTimeSubmit = (date: Date) => {
// //     setSelectedDate(date);
// //     // Simulate analysis results
// //     setAnalysisResults({
// //       cmeDetected: Math.random() > 0.35, // Increased from 0.7 to 0.35 for ~65% CME detection rate
// //       confidence: Math.random() * 100,
// //       intensity: Math.random() * 10,
// //       estimatedArrival: new Date(date.getTime() + (6 + Math.random() * 2) * 60 * 60 * 1000),
// //       angularWidth: 90 + Math.random() * 270,
// //       velocity: 300 + Math.random() * 1200,
// //       type: ['Partial', 'Halo', 'Full Halo'][Math.floor(Math.random() * 3)]
// //     });
// //   };

// //   const tabs = [
// //     { id: 'dashboard', label: 'Dashboard', icon: Activity },
// //     { id: 'gemini', label: 'AI Analysis', icon: Brain },
// //     { id: 'alerts', label: 'Live Alerts', icon: Bell },
// //     { id: 'analysis', label: 'Event Analysis', icon: BarChart3 },
// //     { id: 'prediction', label: 'Prediction Module', icon: Target },
// //     { id: 'validation', label: 'Model Validation', icon: Award },
// //     { id: 'comparison', label: 'Model Comparison', icon: BarChart3 },
// //     { id: 'trajectory', label: 'Parker Spiral', icon: TrendingUp },
// //     { id: 'technical', label: 'Technical Details', icon: Zap }
// //   ];

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
// //       {/* Animated background stars */}
// //       <div className="fixed inset-0 overflow-hidden pointer-events-none">
// //         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-900/40 to-slate-900"></div>
// //         {[...Array(50)].map((_, i) => (
// //           <div
// //             key={i}
// //             className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
// //             style={{
// //               left: `${Math.random() * 100}%`,
// //               top: `${Math.random() * 100}%`,
// //               animationDelay: `${Math.random() * 3}s`,
// //               animationDuration: `${2 + Math.random() * 3}s`
// //             }}
// //           />
// //         ))}
// //       </div>

// //       <div className="relative z-10">
// //         {/* Header */}
// //         <header className="bg-slate-800/30 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50">
// //           <div className="container mx-auto px-6 py-4">
// //             <div className="flex items-center justify-between">
// //               <div className="flex items-center gap-3">
// //                 <div className="relative">
// //                   <Sun className="w-8 h-8 text-orange-400 animate-spin" style={{ animationDuration: '20s' }} />
// //                   <div className="absolute inset-0 bg-orange-400/20 rounded-full blur-md"></div>
// //                 </div>
// //                 <div>
// //                   <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
// //                     Aditya-L1 Advanced CME Detection & Prevention System
// //                   </h1>
// //                   <p className="text-sm text-slate-300">SWIS-ASPEX Payload • AI-Powered Space Weather Protection</p>
// //                 </div>
// //               </div>
// //               <div className="flex items-center gap-4">
// //                 <div className="flex items-center gap-3 text-emerald-400">
// //                   <img 
// //                     src="https://images.pexels.com/photos/87651/earth-blue-planet-globe-planet-87651.jpeg?auto=compress&cs=tinysrgb&w=64&h=64&fit=crop" 
// //                     alt="Solarithm" 
// //                     className="w-8 h-8 rounded-full object-cover border border-emerald-400/30"
// //                   />
// //                   <span className="text-sm font-medium">Solarithm</span>
// //                 </div>
// //                 <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
// //               </div>
// //             </div>
// //           </div>
// //         </header>

// //         {/* Main Content */}
// //         <main className="container mx-auto px-6 py-8">
// //           {/* Navigation Tabs */}
// //           <div className="mb-8">
// //             <div className="flex flex-wrap gap-2 bg-slate-800/30 backdrop-blur-md rounded-xl p-2 border border-purple-500/20">
// //               {tabs.map((tab) => {
// //                 const IconComponent = tab.icon;
// //                 return (
// //                   <button
// //                     key={tab.id}
// //                     onClick={() => setActiveTab(tab.id)}
// //                     className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
// //                       activeTab === tab.id
// //                         ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
// //                         : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
// //                     }`}
// //                   >
// //                     <IconComponent className="w-4 h-4" />
// //                     {tab.label}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </div>

// //           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
// //             {/* Left Column - Controls */}
// //             <div className="lg:col-span-1 space-y-6">
// //               <TodaysCMEChances />
// //               <EarthImpactCountdown analysisResults={analysisResults} />
// //               <CMEEventInput onSubmit={handleDateTimeSubmit} />
// //               {activeTab === 'alerts' ? <RealTimeAlerts /> : <LastCMEDetails />}
// //             </div>

// //             {/* Right Column - Dynamic Content */}
// //             <div className="lg:col-span-2">
// //               {activeTab === 'dashboard' && (
// //                 <Dashboard 
// //                   selectedDate={selectedDate}
// //                   analysisResults={analysisResults}
// //                 />
// //               )}
// //               {activeTab === 'gemini' && (
// //                 <GeminiAnalysis 
// //                   selectedDate={selectedDate}
// //                   analysisResults={analysisResults}
// //                 />
// //               )}
// //               {activeTab === 'alerts' && (
// //                 <div className="space-y-6">
// //                   <Dashboard 
// //                     selectedDate={selectedDate}
// //                     analysisResults={analysisResults}
// //                   />
// //                 </div>
// //               )}
// //               {activeTab === 'analysis' && (
// //                 <div className="space-y-6">
// //                   <ParameterCorrelationMatrix selectedDate={selectedDate} />
// //                   <HistoricalAnalogs analysisResults={analysisResults} />
// //                 </div>
// //               )}
// //               {activeTab === 'prediction' && (
// //                 <div className="space-y-6">
// //                   <GeomagneticStormDial analysisResults={analysisResults} />
// //                   <Dashboard 
// //                     selectedDate={selectedDate}
// //                     analysisResults={analysisResults}
// //                   />
// //                 </div>
// //               )}
// //               {activeTab === 'validation' && (
// //                 <div className="space-y-6">
// //                   <ROCCurveComparison />
// //                   <ModelComparison />
// //                 </div>
// //               )}
// //               {activeTab === 'comparison' && <ModelComparison />}
// //               {activeTab === 'trajectory' && (
// //                 <ParkerSpiralVisualization analysisResults={analysisResults} />
// //               )}
// //               {activeTab === 'technical' && <TechnicalDetails />}
// //             </div>
// //           </div>

// //           {/* Graphs Section */}
// //           {(activeTab === 'dashboard' || activeTab === 'gemini' || activeTab === 'analysis') && (
// //             <div className="mt-8">
// //               <GraphsSection selectedDate={selectedDate} />
// //             </div>
// //           )}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;