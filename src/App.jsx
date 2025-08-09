import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { useAuth } from './context/AuthContext';

// Layouts
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Home from './pages/public/Home';
import ProductListing from './pages/public/ProductListing';
import ProductDetails from './pages/public/ProductDetails';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// User Pages
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import OrderHistory from './pages/user/OrderHistory';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import ProductManagement from './pages/admin/ProductManagement';
import OrderManagement from './pages/admin/OrderManagement';
import CustomerManagement from './pages/admin/CustomerManagement';
import Settings from './pages/admin/Settings';

// Protected Route Components
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-maroon-700"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  
  if (user && (window.location.pathname === '/login' || window.location.pathname === '/register')) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <UserLayout>
          <Home />
        </UserLayout>
      } />
      
      <Route path="/products" element={
        <UserLayout>
          <ProductListing />
        </UserLayout>
      } />
      
      <Route path="/product/:id" element={
        <UserLayout>
          <ProductDetails />
        </UserLayout>
      } />
      
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />
      
      {/* User Protected Routes */}
      <Route path="/cart" element={
        <ProtectedRoute>
          <UserLayout>
            <Cart />
          </UserLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/checkout" element={
        <ProtectedRoute>
          <UserLayout>
            <Checkout />
          </UserLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/orders" element={
        <ProtectedRoute>
          <UserLayout>
            <OrderHistory />
          </UserLayout>
        </ProtectedRoute>
      } />
      
      {/* Admin Protected Routes */}
      <Route path="/admin" element={
        <ProtectedRoute adminOnly={true}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/products" element={
        <ProtectedRoute adminOnly={true}>
          <AdminLayout>
            <ProductManagement />
          </AdminLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/orders" element={
        <ProtectedRoute adminOnly={true}>
          <AdminLayout>
            <OrderManagement />
          </AdminLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/customers" element={
        <ProtectedRoute adminOnly={true}>
          <AdminLayout>
            <CustomerManagement />
          </AdminLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/settings" element={
        <ProtectedRoute adminOnly={true}>
          <AdminLayout>
            <Settings />
          </AdminLayout>
        </ProtectedRoute>
      } />
      
      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="App">
            <AppRoutes />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;