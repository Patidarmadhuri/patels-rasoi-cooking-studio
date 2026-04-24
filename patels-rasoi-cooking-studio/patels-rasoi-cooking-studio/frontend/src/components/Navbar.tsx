import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const linkClass = (path: string) =>
    location.pathname === path
      ? 'text-green-800 font-semibold'
      : 'text-gray-700 hover:text-green-600';
  return (
    <nav className="bg-cream-100 border-b border-green-200">
      <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between">
        <span className="text-2xl font-bold text-green-800">Patel’s Rasoi</span>
        <div className="space-x-4">
          <Link className={linkClass('/')} to="/">Startseite</Link>
          <Link className={linkClass('/kochkurse')} to="/kochkurse">Kochkurse</Link>
          <Link className={linkClass('/privatkoch')} to="/privatkoch">Privatkoch</Link>
          <Link className={linkClass('/raum-mieten')} to="/raum-mieten">Raum mieten</Link>
          <Link className={linkClass('/kontakt')} to="/kontakt">Kontakt</Link>
          <Link className={linkClass('/admin')} to="/admin">Admin</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;