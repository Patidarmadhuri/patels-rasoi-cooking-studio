import React from 'react';

const PrivateChefPage: React.FC = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-800">Privatkoch</h2>
      <p>
        Lassen Sie den Chefkoch zu Ihnen nach Hause kommen!  Wir bieten individuelle Kochabende in Ihrem
        eigenen Zuhause an.  Sie wählen das Menü, wir bringen die Zutaten und die Geschichten dazu.
      </p>
      <p>Bitte kontaktieren Sie uns per E‑Mail oder Telefon, um einen Termin zu vereinbaren.</p>
      <ul>
        <li><strong>E‑Mail:</strong> info@patelsrasoi.de</li>
        <li><strong>Telefon:</strong> +49 170 1234567</li>
      </ul>
    </div>
  );
};

export default PrivateChefPage;