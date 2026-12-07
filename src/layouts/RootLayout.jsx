import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Written once here for all nested child routes */}
      <Navbar />
      <main className="container" style={{ flex: 1, padding: '28px 16px' }}>
        {/* React Router injects Accueil, ArticleList, ArticleDetail, or ArticleCreate here
        */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}