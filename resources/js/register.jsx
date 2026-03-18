import './bootstrap';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import RegisterPage from './pages/RegisterPage';

const el = document.getElementById('app');

if (el) {
  createRoot(el).render(
    <React.StrictMode>
      <ChakraProvider>
        <RegisterPage />
      </ChakraProvider>
    </React.StrictMode>
  );
}
