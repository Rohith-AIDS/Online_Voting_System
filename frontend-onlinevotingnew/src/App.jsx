
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Vote from './components/Vote';
import AdminPanel from './components/AdminPanel';
import Results from './components/Results';
import PrivateRoute from './components/PrivateRoute';

export default function App(){
  return (
    <div>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <PrivateRoute><Dashboard /></PrivateRoute>
          } />
          <Route path="/vote/:candidateId" element={
            <PrivateRoute><Vote /></PrivateRoute>
          } />
          <Route path="/admin" element={
            <PrivateRoute adminOnly={true}><AdminPanel /></PrivateRoute>
          } />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </div>
  );
}
