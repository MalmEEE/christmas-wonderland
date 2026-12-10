
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Hero from './components/layout/Hero';
import Snowfall from './components/effects/Snowfall';
import Countdown from './components/common/Countdown';
import Village from './pages/Village';
import VillageDetail from './pages/VillageDetail';
import AdventCalendar from './pages/AdventCalendar';
import { ThemeProvider } from './context/ThemeContext';
import SantasHouse from './pages/SantasHouse';

function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
    <BrowserRouter>
    <Snowfall />
    <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/village" element={<Village />} />
        <Route path="/advent-calendar" element={<AdventCalendar />} />
        <Route
          path="/village/santas-house"
          element={<SantasHouse />}
        />
        <Route path="/village/:slug" element={<VillageDetail />} />
        <Route path="/advent-calendar" element={<AdventCalendar />} />
        <Route path="/santas-house" element={<SantasHouse />} />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
