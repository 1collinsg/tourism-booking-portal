import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { EmergencyContact } from './EmergencyContact';

export function Layout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <EmergencyContact />
    </div>
  );
}