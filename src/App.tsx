import { Navigate, Route, Routes } from 'react-router-dom';

import { PublicLayout } from './components/PublicLayout';
import About from './pages/About';
import Community from './pages/Community';
import Contact from './pages/Contact';
import Cookies from './pages/Cookies';
import Download from './pages/Download';
import FAQ from './pages/FAQ';
import Home from './pages/Home';
import Mission from './pages/Mission';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/download" element={<Download />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/community" element={<Community />} />
        <Route path="/support" element={<Navigate to="/faq" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
