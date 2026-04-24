export async function bookClass(classId: number, name: string, email: string, people: number, message: string): Promise<void> {
  const params = new URLSearchParams({ classId: String(classId), name, email, people: String(people), message });
  const res = await fetch(`http://localhost:8080/api/bookings?${params.toString()}`, {
    method: 'POST'
  });
  if (!res.ok) {
    throw new Error('Buchung fehlgeschlagen');
  }
}