import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SentimentView from './components/SentimentView';
import TrendView from './components/TrendView';
import FakeNewsView from './components/FakeNewsView';
import OpinionView from './components/OpinionView';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveView} />;
      case 'sentiment':
        return <SentimentView />;
      case 'trends':
        return <TrendView />;
      case 'fakenews':
        return <FakeNewsView />;
      case 'opinions':
        return <OpinionView />;
      default:
        return <Dashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="app-layout" id="app-root">
      <Sidebar activeView={activeView} onNavigate={setActiveView} />
      <main className="main-content">
        <div className="content-wrapper">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;
