// src/components/ToastProvider.jsx
import { Toaster } from 'react-hot-toast';

export const ToastProvider = () => (
  <Toaster
    position="bottom-right"
    containerStyle={{
      zIndex: 99999, // ערך גבוה מאוד
    }}
    toastOptions={{
      duration: 2000,
      style: {
        fontFamily: 'Heebo, sans-serif',
        direction: 'rtl',
        fontSize: '14px',
      },
    }}
  />
);