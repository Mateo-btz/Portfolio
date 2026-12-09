import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import Accueil from './Accueil.jsx';
import AboutMe from './AboutMe.jsx';
import About from './About.jsx';
import Portfolio from './Portfolio.jsx';
import Contact from './Contact.jsx';
import RenePrivacy from './RenePrivacy.jsx';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/Accueil" element={<Accueil />} />
        <Route path="/AboutMe" element={<AboutMe />} />
        <Route path="/About" element={<About />} />
        <Route path="/Portfolio" element={<Portfolio />} />
        <Route path="/Contact" element={<Contact />} />
      </Route>
      {/* Page autonome liée depuis la fiche Play Store de l'appli */}
      <Route path="/RenePrivacy" element={<RenePrivacy />} />
      <Route path="*" element={<Navigate to="/Accueil" replace />} />
    </Routes>
  );
}

export default App;
