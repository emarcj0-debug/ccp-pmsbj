import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import LoginPage from './pages/LoginPage';

const el = document.getElementById('app');

if (el) {
  createRoot(el).render(
    <React.StrictMode>
      <ChakraProvider>
        <LoginPage />
      </ChakraProvider>
    </React.StrictMode>
  );
}
