import { useEffect, useState } from 'react';
import { CookingClass, fetchUpcoming, subscribeToNewClasses } from '../api/classes';

export default function useClasses() {
  const [classes, setClasses] = useState<CookingClass[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUpcoming()
      .then(setClasses)
      .catch(err => setError(err.message));
    const source = subscribeToNewClasses((cc) => {
      setClasses((prev) => [...prev, cc]);
    });
    return () => source.close();
  }, []);

  return { classes, error };
}