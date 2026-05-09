import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from './components/LoginPage';
import { ClientInterface } from './components/ClientInterface';
import { OrganizerInterface } from './components/OrganizerInterface';
import { AdminInterface } from './components/AdminInterface';
import ProtectedRoute from './components/ProtectedRoute';
import { Toaster } from 'sonner';
import { BookingSuccess } from './components/client/BookingSuccess';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster position="top-right" richColors />
      <Routes>
        <Route path="/" element={<Navigate to="/client" />} />
        <Route path="/login" element={<LoginPage />} />
        
        {/* We can temporarily disable strict role checking for demo purposes or adjust later */}
        <Route path="/client/booking/success" element={<BookingSuccess />} />
        <Route path="/client/*" element={<ClientInterface />} />
        
        <Route path="/organizer/*" element={
          <ProtectedRoute role="organizer">
            <OrganizerInterface />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/*" element={
          <ProtectedRoute role="admin">
            <AdminInterface />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}