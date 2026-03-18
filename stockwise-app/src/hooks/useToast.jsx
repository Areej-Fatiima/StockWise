import { useState, useEffect } from 'react';
import { subscribeToToast } from '../utils/toast';

/**
 * Hook to subscribe to global toast notifications
 * Returns [toast, setToast] for display and update
 */
export function useToast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const listener = (payload) => {
      setToast(payload);
      setTimeout(() => setToast(null), 3000);
    };
    const unsubscribe = subscribeToToast(listener);
    return unsubscribe;
  }, []);

  return [toast, setToast];
}
