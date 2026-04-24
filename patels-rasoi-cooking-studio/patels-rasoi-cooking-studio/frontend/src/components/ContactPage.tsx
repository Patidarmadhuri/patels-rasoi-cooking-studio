import React, { useState } from 'react';

const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  };
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-800">Kontakt</h2>
      <p>
        Haben Sie Fragen oder besondere Wünsche?  Wir freuen uns auf Ihre Nachricht.
      </p>
      {submitted && <p className="text-green-700">Vielen Dank für Ihre Anfrage! Wir melden uns bald bei Ihnen.</p>}
      <form onSubmit={handleSubmit} className="max-w-lg">
        <input className="form-input" name="name" placeholder="Name" required />
        <input className="form-input" type="email" name="email" placeholder="E‑Mail" required />
        <textarea className="form-textarea" name="message" placeholder="Nachricht" required></textarea>
        <button type="submit" className="btn btn-primary">Senden</button>
      </form>
      <div>
        <h3 className="font-semibold">Adresse</h3>
        <p>Berger Straße 123, 60385 Frankfurt am Main</p>
        <p><strong>E‑Mail:</strong> info@patelsrasoi.de</p>
        <p><strong>Telefon:</strong> +49 170 1234567</p>
      </div>
    </div>
  );
};

export default ContactPage;