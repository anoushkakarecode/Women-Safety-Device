import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden relative">
      {/* Decorative background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[60%] left-[20%] w-[50%] h-[30%] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <main className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <header className="mb-10 text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-br from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent inline-block mb-3 drop-shadow-sm">
            Threat Detection System
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            AI-powered multisensory security monitoring with continuous sliding-window risk evaluation and automated SOS alerting.
          </p>
        </header>

        <Dashboard />
      </main>
    </div>
  );
}

export default App;
