import React from 'react';

const RentSpacePage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-800">Raum mieten</h2>
      <p>
        Unser Studio eignet sich perfekt für Kochpartys, Team‑Events oder private Feiern.  Es bietet eine
        voll ausgestattete Küche und Platz für bis zu 16 Teilnehmer.
      </p>
      <p>Kontaktieren Sie uns für Verfügbarkeit und Preise:</p>
      <ul>
        <li><strong>E‑Mail:</strong> info@patelsrasoi.de</li>
        <li><strong>Telefon:</strong> +49 170 1234567</li>
      </ul>
    </div>
  );
};

export default RentSpacePage;