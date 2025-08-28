import React from 'react';
import { HomePage } from '../pages/home/HomePage';
import { Header } from '../widgets/header/Header';

export const AppRouter: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <Header />
      <main>
        <HomePage />
      </main>
    </div>
  );
};
