// src/components/Layout.jsx
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav'; // Import the new BottomNav

export const Layout = () => {
  return (
    // Add padding to the bottom to prevent content from being hidden by the BottomNav
    <div className="flex flex-col min-h-screen bg-gray-50" style={{ paddingBottom: '70px' }}>
      <Navbar />

      <main role="main" className="flex-grow container mx-auto px-6 py-12">
        <Outlet />
      </main>
      
      {/* Replace the old Footer with the new BottomNav */}
      <BottomNav />
    </div>
  );
};