import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-fade-in-up w-full h-full flex-grow flex flex-col">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        
        {/* Separate Login Pages */}
        <Route path="/candidate/login" element={<Login role="candidate" />} />
        <Route path="/employer/login" element={<Login role="employer" />} />
        
        <Route path="/register" element={<Register />} />
        
        <Route path="/candidate/dashboard" element={
          <ProtectedRoute allowedRole="candidate">
            <CandidateDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/employer/dashboard" element={
          <ProtectedRoute allowedRole="employer">
            <EmployerDashboard />
          </ProtectedRoute>
        } />

        <Route path="/feed" element={
          <ProtectedRoute>
            <Feed />
          </ProtectedRoute>
        } />

        <Route path="/connections" element={
          <ProtectedRoute>
            <Connections />
          </ProtectedRoute>
        } />

        <Route path="/profile/:type/:id" element={
          <ProtectedRoute>
            <PublicProfile />
          </ProtectedRoute>
        } />
        
        <Route path="/messages" element={
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        } />
        
        <Route path="/insights" element={
          <ProtectedRoute>
            <Insights />
          </ProtectedRoute>
        } />
        
        <Route path="/archives" element={
          <ProtectedRoute>
            <Archives />
          </ProtectedRoute>
        } />
        
        {/* Fallback for old /login route */}
        <Route path="/login" element={<Navigate to="/candidate/login" replace />} />
      </Routes>
    </div>
  );
};
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CandidateDashboard from './pages/CandidateDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import Feed from './pages/Feed';
import Connections from './pages/Connections';
import PublicProfile from './pages/PublicProfile';
import Messages from './pages/Messages';
import Insights from './pages/Insights';
import Archives from './pages/Archives';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem('access_token');
  const userType = localStorage.getItem('user_type');
  
  if (!token) return <Navigate to="/candidate/login" replace />;
  if (allowedRole && userType !== allowedRole) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-900 text-slate-50">
        <Navbar />
        <main className="flex-grow container mx-auto px-4 py-8 flex flex-col">
          <AnimatedRoutes />
        </main>
      </div>
    </Router>
  );
}

export default App;
