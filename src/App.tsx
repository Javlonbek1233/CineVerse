import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import TimelinePage from './pages/TimelinePage';
import TheoriesPage from './pages/TheoriesPage';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <Router>
      <div className="h-screen w-full flex flex-col overflow-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/timelines" element={<TimelinePage />} />
          <Route path="/community" element={<div className="flex-1 flex items-center justify-center text-white/40 italic font-serif text-2xl px-12 text-center">Community neural links are being established... Coming Soon.</div>} />
          <Route path="/theories" element={<TheoriesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
