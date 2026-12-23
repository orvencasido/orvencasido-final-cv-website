import React from 'react';
import { Outlet } from 'react-router-dom';
import { PublicNavbar } from './PublicNavbar';
import { PublicFooter } from './PublicFooter';
import { TopProgressBar } from './TopProgressBar';
import { FloatingPhonePlayer } from './FloatingPhonePlayer';
import { ChristmasBanner } from './ChristmasBanner';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-beige-100 text-matcha-900 flex flex-col font-sans transition-colors duration-200 overflow-x-clip">
      <TopProgressBar />
      <ChristmasBanner />
      <PublicNavbar />
      <main className="holiday-main relative flex-1 w-full overflow-x-hidden">
        <Outlet />
      </main>
      <div className="holiday-village" aria-hidden="true" />
      <PublicFooter />
      <FloatingPhonePlayer />
    </div>
  );
};

