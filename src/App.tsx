import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { DashboardHome } from './components/layout/DashboardHome';
import { AboutProject } from './components/layout/AboutProject';
import { LogicGatesSimulator } from './components/modules/LogicGatesSimulator';
import { KMapSimulator } from './components/modules/KMapSimulator';
import { AdderSubtractorSimulator } from './components/modules/AdderSubtractorSimulator';
import { BCDAdderSimulator } from './components/modules/BCDAdderSimulator';
import { CodeConverterSimulator } from './components/modules/CodeConverterSimulator';
import { FlipFlopSimulator } from './components/modules/FlipFlopSimulator';
import { RegistersCountersSimulator } from './components/modules/RegistersCountersSimulator';
import { FSMSimulator } from './components/modules/FSMSimulator';
import { LearningSection } from './components/modules/LearningSection';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <DashboardHome onNavigate={setCurrentView} />;
      case 'gates':
        return <LogicGatesSimulator />;
      case 'kmap':
        return <KMapSimulator />;
      case 'adders':
        return <AdderSubtractorSimulator />;
      case 'bcd':
        return <BCDAdderSimulator />;
      case 'converters':
        return <CodeConverterSimulator />;
      case 'flipflops':
        return <FlipFlopSimulator />;
      case 'registers':
        return <RegistersCountersSimulator />;
      case 'fsm':
        return <FSMSimulator />;
      case 'learning':
        return <LearningSection />;
      case 'about':
        return <AboutProject />;
      case 'all':
        return (
          <div className="space-y-8">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl">
              <h2 className="text-xl font-bold text-white">All Simulators Laboratory Suite</h2>
              <p className="text-xs text-slate-400 mt-1">Direct access to every interactive circuit simulator.</p>
            </div>
            <DashboardHome onNavigate={setCurrentView} />
          </div>
        );
      default:
        return <DashboardHome onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className={`min-h-screen flex ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      <Sidebar
        currentView={currentView}
        onNavigate={setCurrentView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setIsSidebarOpen(true)}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
