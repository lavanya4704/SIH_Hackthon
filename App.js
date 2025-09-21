import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MapVR from './components/MapVR';
import Market from './components/Market';
import Feedback from './components/Feedback';
import AboutContact from './components/AboutContact';
import Navbar from './components/Navbar'; // Importing the chatbot component
import Languages from './languages';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map-vr" element={<MapVR />} />
        <Route path="/market" element={<Market />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/about" element={<AboutContact />} />
      </Routes>
      
      {/* Always show the chatbot on all pages */}
      <Languages />
    </Router>
  );
}

export default App;
