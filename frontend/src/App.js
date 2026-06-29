import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// 1. Protected Route: Yeh check karega ki user logged in hai ya nahi
const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);
  // Agar token hai toh page dikhao, nahi toh Login par bhej do
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    // 2. AuthProvider ko sabse upar rakha hai taaki saare pages ko login status pata rahe
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route: Koi bhi khol sakta hai */}
          <Route path="/login" element={<Login />} />

          {/* Protected Route: Sirf login karne ke baad khulega */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />

          {/* Default Route: Agar koi galat URL dale toh seedhe dashboard/login par bhej do */}
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;