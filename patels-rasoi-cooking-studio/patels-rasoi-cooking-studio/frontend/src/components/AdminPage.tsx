import React, { useState } from 'react';
import { createClass } from '../api/classes';

const AdminPage: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const date = formData.get('date') as string;
    const time = formData.get('time') as string;
    const maxParticipants = parseInt(formData.get('maxParticipants') as string, 10);
    const price = parseFloat(formData.get('price') as string);
    const dateTime = new Date(`${date}T${time}`).toISOString();
    try {
      await createClass({ title, description, dateTime, maxParticipants, price });
      setStatus('Kurs wurde hinzugefügt!');
      e.currentTarget.reset();
    } catch {
      setStatus('Fehler beim Hinzufügen.');
    }
  };
  return (
    <div className="space-y-4 max-w-xl">
      <h2 className="text-3xl font-bold text-green-800">Admin – Neuen Kurs hinzufügen</h2>
      {status && <p className="text-green-700">{status}</p>}
      <form onSubmit={handleSubmit}>
        <input className="form-input" name="title" placeholder="Titel" required />
        <textarea className="form-textarea" name="description" placeholder="Beschreibung" required></textarea>
        <div className="grid grid-cols-2 gap-2">
          <input className="form-input" type="date" name="date" required />
          <input className="form-input" type="time" name="time" required />
        </div>
        <input className="form-input" type="number" name="maxParticipants" placeholder="Max. Teilnehmer" min="1" required />
        <input className="form-input" type="number" step="0.01" name="price" placeholder="Preis in EUR" required />
        <button type="submit" className="btn btn-primary">Kurs erstellen</button>
      </form>
    </div>
  );
};

export default AdminPage;