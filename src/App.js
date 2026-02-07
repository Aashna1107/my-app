import React from 'react';

// Import pages
import Home from './pages/Home';
import CitizenDashboard from './pages/CitizenDashboard';
import PolicyDashboard from './pages/PolicyDashboard';

// Import components
import Navbar from './components/Navbar';
import AQICard from './components/AQICard';
import ForeCastCard from './components/ForeCastCard';
import SourceBreakdown from './components/SourceBreakdown';

// Import dummy data
import DummyData from './Data/DummyData';

function App() {
  return (
    <div className="App">
      {/* Navbar shown on all pages */}
      <Navbar />

      {/* Example: Show Home page */}
      <Home />

      {/* Optionally show multiple pages/components */}
      {/* <CitizenDashboard /> */}
      {/* <PolicyDashboard /> */}

      {/* Example rendering components with dummy data */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        <AQICard Data={DummyData.aqi} />
        <ForeCastCard Data={DummyData.ForeCastData} />
      </div>

      <SourceBreakdown Data={DummyData.SourceBreakdown} />
    </div>
  );
}

export default App;