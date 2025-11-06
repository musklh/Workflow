import React from 'react';
import AppLayout from './components/layout/AppLayout';
import { Toaster } from './components/ui/sonner';
import usePersistence from './composables/usePersistence';

function App() {
  usePersistence(); // Initialize persistence logic

  return (
    <>
      <AppLayout />
      <Toaster />
    </>
  );
}

export default App;


