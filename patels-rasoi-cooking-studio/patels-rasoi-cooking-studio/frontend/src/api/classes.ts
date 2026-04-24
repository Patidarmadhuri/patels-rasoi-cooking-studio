export interface CookingClass {
  id?: number;
  title: string;
  description: string;
  dateTime: string;
  maxParticipants: number;
  price: number;
}

const API_URL = 'http://localhost:8080/api/classes';

export async function fetchUpcoming(): Promise<CookingClass[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to load classes');
  return res.json();
}

export async function createClass(cc: CookingClass): Promise<CookingClass> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cc)
  });
  if (!res.ok) throw new Error('Failed to create class');
  return res.json();
}

export function subscribeToNewClasses(onMessage: (cc: CookingClass) => void): EventSource {
  const source = new EventSource(`${API_URL}/stream`);
  source.addEventListener('new-class', (evt) => {
    const data = JSON.parse((evt as MessageEvent).data);
    onMessage(data as CookingClass);
  });
  return source;
}