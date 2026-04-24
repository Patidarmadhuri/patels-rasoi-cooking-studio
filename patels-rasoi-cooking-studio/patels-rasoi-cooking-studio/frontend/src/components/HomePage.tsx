import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="text-center py-8 bg-cream-100 rounded-lg shadow">
        <h2 className="text-4xl font-bold text-green-800 mb-4">Willkommen bei Patel’s Rasoi</h2>
        <p className="text-gray-700 max-w-xl mx-auto">
          Erleben Sie die Aromen Indiens in unserem gemütlichen Kochstudio in Frankfurt.  Wir bringen Ihnen
          authentische Rezepte bei und erzählen die Geschichten hinter den Gerichten.
        </p>
        <Link to="/kochkurse" className="btn btn-primary mt-6">Kochkurse ansehen</Link>
      </section>
      <section className="space-y-4">
        <h3 className="text-2xl font-semibold text-green-800">Warum indisch kochen?</h3>
        <p>
          Die indische Küche ist vielfältig und gesund, voller Gewürze, Farben und Aromen.  Bei uns lernen Sie,
          wie Sie authentische Gerichte mit lokalen Zutaten zubereiten können – ideal für Familienabende oder
          besondere Anlässe.
        </p>
      </section>
    </div>
  );
};

export default HomePage;