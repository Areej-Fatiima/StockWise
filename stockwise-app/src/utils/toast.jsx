/**
 * Simple toast notification utility
 * Uses React state to show success/error messages
 */

// Store for toast listeners (singleton pattern for toast updates)
let toastListeners = [];

export function subscribeToToast(listener) {
  toastListeners.push(listener);
  return () => {
    toastListeners = toastListeners.filter(l => l !== listener);
  };
}

export function showToast(message, type = 'success') {
  toastListeners.forEach(listener => listener({ message, type }));
}
