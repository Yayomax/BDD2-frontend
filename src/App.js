import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Postulacion from './pages/Postulacion';
import Estado from './pages/Estado';
import Inscripcion from './pages/Inscripcion';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/postulacion" element={<Postulacion />} />
          <Route path="/estado" element={<Estado />} />
          <Route path="/inscripcion" element={<Inscripcion />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
