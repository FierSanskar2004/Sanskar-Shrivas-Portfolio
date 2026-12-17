import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Foot from '../components/Foot';
import Home from '../components/Home';
import Project from '../components/Project';
import Contacts from '../components/Contacts';

function AppRoutes() {
  const location = useLocation();

  return (
    <div className="page-transition" key={location.key}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-shell">
        <Navbar />
        <main className="app-main">
          <AppRoutes />
        </main>
        <Foot />
      </div>
    </BrowserRouter>
  );
}
