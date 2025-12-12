import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import MoodsPage from './components/MoodsPage';
import WhyMoodPage from './components/WhyMoodPage';
import AboutPage from './components/AboutPage';
import MoodDetailPage from './components/MoodDetailPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#F5F1E8] via-[#E8DED0] to-[#D4C4B0]">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/moods" element={<MoodsPage />} />
          <Route path="/moods/:moodId" element={<MoodDetailPage />} />
          <Route path="/why-mood" element={<WhyMoodPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Router>
  );
}