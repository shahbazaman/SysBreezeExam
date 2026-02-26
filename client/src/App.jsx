import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Notes from './pages/Notes';
const ProtectedRoute = ({ children }) => {
    return localStorage.getItem('token') ? children : <Navigate to="/login" />;
};
export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/notes" />} />
            </Routes>
        </BrowserRouter>
    );
}