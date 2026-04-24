import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import ClassesPage from './components/ClassesPage';
import PrivateChefPage from './components/PrivateChefPage';
import RentSpacePage from './components/RentSpacePage';
import ContactPage from './components/ContactPage';
import AdminPage from './components/AdminPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/kochkurse" element={<ClassesPage />} />
          <Route path="/privatkoch" element={<PrivateChefPage />} />
          <Route path="/raum-mieten" element={<RentSpacePage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;