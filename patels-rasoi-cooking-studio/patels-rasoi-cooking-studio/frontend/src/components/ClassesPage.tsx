import React, { useState } from 'react';
import useClasses from '../hooks/useClasses';
import { CookingClass } from '../api/classes';
import { bookClass } from '../api/bookings';

const ClassesPage: React.FC = () => {
  const { classes, error } = useClasses();
  const [bookingStatus, setBookingStatus] = useState<string | null>(null);

  function formatDate(dateTime: string) {
    return new Date(dateTime).toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
  }

  async function handleBook(cc: CookingClass, form: HTMLFormElement) {
    const formData = new FormData(form);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const people = parseInt(formData.get('people') as string, 10);
    const message = (formData.get('message') as string) || '';
    try {
      await bookClass(cc.id!, name, email, people, message);
      setBookingStatus('Buchung erfolgreich!');
      form.reset();
    } catch {
      setBookingStatus('Buchung fehlgeschlagen.');
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-green-800">Kommende Kochkurse</h2>
      {error && <p className="text-red-600">{error}</p>}
      {bookingStatus && <p className="text-green-700">{bookingStatus}</p>}
      {classes.length === 0 && <p>Es sind noch keine Kochkurse geplant.</p>}
      {classes.map(cc => (
        <div key={cc.id} className="p-4 bg-white rounded shadow space-y-2">
          <h3 className="text-xl font-semibold">{cc.title}</h3>
          <p className="text-gray-700">{cc.description}</p>
          <p><strong>Termin:</strong> {formatDate(cc.dateTime)}</p>
          <p><strong>Preis:</strong> {cc.price.toFixed(2)} €</p>
          <p><strong>Max. Teilnehmer:</strong> {cc.maxParticipants}</p>
          <form onSubmit={e => { e.preventDefault(); handleBook(cc, e.currentTarget); }}>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mt-2">
              <input className="form-input" name="name" placeholder="Name" required />
              <input className="form-input" type="email" name="email" placeholder="E‑Mail" required />
              <input className="form-input" type="number" name="people" placeholder="Personen" min="1" max={cc.maxParticipants} required />
              <input className="form-input" name="message" placeholder="Nachricht (optional)" />
            </div>
            <button type="submit" className="btn btn-primary mt-2">Buchen</button>
          </form>
        </div>
      ))}
    </div>
  );
};

export default ClassesPage;