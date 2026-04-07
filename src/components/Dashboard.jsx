import React, { useState, useEffect } from 'react';
import { AlertTriangle, Activity, MapPin, Clock, Mic, ShieldAlert, FileAudio, CheckCircle2 } from 'lucide-react';

const Dashboard = () => {
  const [inputs, setInputs] = useState({
    location_risk: 50,
    time_risk: 30,
    motion_risk: 20,
    audio_risk: 10
  });

  const [status, setStatus] = useState('SAFE');
  const [avgRisk, setAvgRisk] = useState(0);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [audioRecording, setAudioRecording] = useState(false);

  // Colors based on state
  const stateColors = {
    SAFE: 'from-emerald-500 to-teal-500 text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    SUSPICIOUS: 'from-amber-400 to-orange-500 text-amber-400 border-amber-500/30 bg-amber-500/10',
    HIGH: 'from-orange-500 to-red-500 text-orange-500 border-orange-500/30 bg-orange-500/10 shadow-[0_0_40px_rgba(249,115,22,0.3)]',
    CRITICAL: 'from-red-600 to-rose-600 text-red-500 border-red-500/50 bg-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.5)] animate-pulse-fast'
  };

  const handleSliderChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: parseInt(value) }));
  };

  const analyzeRisk = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analyze-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputs)
      });
      const data = await res.json();
      
      setStatus(data.threat_level);
      setAvgRisk(data.moving_average_risk);
      
      const newLog = `[${new Date().toLocaleTimeString()}] Analyzed Risk: ${data.moving_average_risk} -> Level: ${data.threat_level}`;
      setLogs(prev => [newLog, ...prev].slice(0, 15));
    } catch (err) {
      console.error(err);
      const newLog = `[${new Date().toLocaleTimeString()}] Error connecting to Engine`;
      setLogs(prev => [newLog, ...prev].slice(0, 15));
    }
    setLoading(false);
  };

  const triggerAlert = async () => {
    try {
      const res = await fetch('/api/trigger-alert', { method: 'POST' });
      const data = await res.json();
      setStatus(data.threat_level || 'CRITICAL');
      setLogs(prev => [`[${new Date().toLocaleTimeString()}] MANUAL SOS SENT!`, ...prev].slice(0, 15));
    } catch (err) {
      console.error(err);
    }
  };

  const mockAudioAnalysis = async () => {
    setAudioRecording(true);
    setTimeout(async () => {
      try {
        const formData = new FormData();
        formData.append('file', new Blob(["dummy audio"], { type: "audio/wav" }));
        
        const res = await fetch('/api/audio-detect', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();
        
        setInputs(prev => ({ ...prev, audio_risk: data.audio_risk }));
        setLogs(prev => [`[${new Date().toLocaleTimeString()}] Audio Analysis: Detected Risk ${data.audio_risk}`, ...prev].slice(0, 15));
      } catch(e) {
        console.error(e);
      }
      setAudioRecording(false);
    }, 2000);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      analyzeRisk();
    }, 800);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputs]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column - Inputs */}
      <div className="lg:col-span-2 space-y-8">
        <div className="glass-panel p-6 sm:p-8 transition-all hover:bg-slate-900/60 duration-300">
          <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3 text-slate-100">
            <Activity className="w-6 h-6 text-blue-400" />
            Live Telemetry Inputs
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-b border-slate-800/80 pb-10">
            {/* Location */}
            <div className="space-y-4 group">
              <div className="flex justify-between items-end">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  <MapPin className="w-4 h-4 text-blue-400"/> Location
                </span>
                <span className="text-white font-mono text-lg">{inputs.location_risk} <span className="text-slate-500 text-sm">/255</span></span>
              </div>
              <input type="range" name="location_risk" min="0" max="255" value={inputs.location_risk} onChange={handleSliderChange}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-blue-500 group-hover:bg-slate-700 transition-colors" />
            </div>

            {/* Time */}
            <div className="space-y-4 group">
              <div className="flex justify-between items-end">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  <Clock className="w-4 h-4 text-purple-400"/> Time
                </span>
                <span className="text-white font-mono text-lg">{inputs.time_risk} <span className="text-slate-500 text-sm">/255</span></span>
              </div>
              <input type="range" name="time_risk" min="0" max="255" value={inputs.time_risk} onChange={handleSliderChange}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-purple-500 group-hover:bg-slate-700 transition-colors" />
            </div>

            {/* Motion */}
            <div className="space-y-4 group">
              <div className="flex justify-between items-end">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  <Activity className="w-4 h-4 text-emerald-400"/> Motion
                </span>
                <span className="text-white font-mono text-lg">{inputs.motion_risk} <span className="text-slate-500 text-sm">/255</span></span>
              </div>
              <input type="range" name="motion_risk" min="0" max="255" value={inputs.motion_risk} onChange={handleSliderChange}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-emerald-500 group-hover:bg-slate-700 transition-colors" />
            </div>

            {/* Audio */}
            <div className="space-y-4 group">
              <div className="flex justify-between items-end">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-400 uppercase">
                  <Mic className="w-4 h-4 text-orange-400"/> Audio
                </span>
                <span className="text-white font-mono text-lg">{inputs.audio_risk} <span className="text-slate-500 text-sm">/255</span></span>
              </div>
              <input type="range" name="audio_risk" min="0" max="255" value={inputs.audio_risk} onChange={handleSliderChange}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-orange-500 group-hover:bg-slate-700 transition-colors" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 items-center justify-between">
             <button 
              onClick={mockAudioAnalysis}
              disabled={audioRecording}
              className={`flex items-center gap-3 px-6 py-3 rounded-xl font-medium transition-all transform hover:scale-[1.02] ${
                audioRecording ? 'bg-slate-800 text-slate-400 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 text-white shadow-lg border border-slate-700'
              }`}
             >
                <FileAudio className={`w-5 h-5 ${audioRecording ? 'animate-pulse text-red-400' : 'text-blue-400'}`} />
                {audioRecording ? 'Capturing Env Audio...' : 'Mock Scream Detect ML'}
             </button>
             
             <button 
              onClick={triggerAlert}
              className="flex items-center gap-3 px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-red-600/20 to-rose-600/20 text-red-400 hover:from-red-600 hover:to-rose-600 hover:text-white border border-red-500/50 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all ml-auto transform hover:scale-[1.02]"
             >
                <ShieldAlert className="w-5 h-5" />
                Trigger Manual SOS
             </button>
          </div>
        </div>
      </div>

      {/* Right Column - Status & Logs */}
      <div className="space-y-8">
        {/* Status Indicator */}
        <div className={`glass-panel p-8 text-center transition-all duration-700 border-2 ${stateColors[status]} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
          
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-950 mb-6 shadow-2xl relative z-10 ${status === 'CRITICAL' ? 'animate-bounce' : ''}`}>
            {status === 'SAFE' && <CheckCircle2 className="w-12 h-12 text-emerald-400" />}
            {status === 'SUSPICIOUS' && <AlertTriangle className="w-12 h-12 text-amber-400" />}
            {status === 'HIGH' && <AlertTriangle className="w-12 h-12 text-orange-500" />}
            {status === 'CRITICAL' && <ShieldAlert className="w-12 h-12 text-red-500" />}
          </div>
          
          <h3 className="text-xs font-black tracking-[0.2em] uppercase mb-2 opacity-70 relative z-10">Threat Level</h3>
          <p className="text-5xl font-black tracking-tight mb-4 relative z-10 drop-shadow-md">
            {status}
          </p>
          
          {loading ? (
            <p className="text-sm font-medium opacity-70 flex items-center justify-center gap-2 relative z-10">
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '100ms' }}></span>
              <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></span>
            </p>
          ) : (
            <p className="text-base font-semibold opacity-90 relative z-10 bg-black/20 py-2 px-4 rounded-full inline-block">
              Risk Index: {avgRisk}
            </p>
          )}
        </div>

        {/* Logs */}
        <div className="glass-panel p-0 h-[320px] flex flex-col overflow-hidden">
          <div className="p-5 border-b border-slate-800/80 bg-slate-900/50">
             <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4" /> System Event Logs
             </h3>
          </div>
          <div className="p-5 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
            {logs.length === 0 && <p className="text-slate-500 text-sm italic">System standing by. No events recorded.</p>}
            {logs.map((log, i) => (
              <div key={i} className="text-[13px] p-3 rounded-lg bg-slate-950 text-slate-300 font-mono border border-slate-800/80 shadow-inner flex items-start gap-3">
                <span className="text-blue-500 mt-0.5">❯</span>
                <span className="leading-relaxed">{log}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
