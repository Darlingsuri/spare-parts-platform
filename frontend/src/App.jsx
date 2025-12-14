import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Layout from './components/Layout';

// Home Page Component
const Home = () => (
  <Layout>
    <div className="container">
      <div style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', background: 'linear-gradient(to right, var(--color-primary), var(--color-accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Find the Perfect Spare Part
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Genuine parts for all your home appliances. Fast delivery and compatibility guaranteed.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/parts" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Shop Now</Link>
          <button className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem', background: 'white', border: '1px solid var(--color-border)' }}>Browse Brands</button>
        </div>
      </div>

      {/* Categories Grid Placeholder */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', padding: '4rem 0' }}>
        {['AC Parts', 'Refrigerator Parts', 'Washing Machine', 'Microwave Parts'].map(cat => (
          <div key={cat} className="card" style={{ textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s', padding: '2rem' }}>
            <h3>{cat}</h3>
          </div>
        ))}
      </div>
    </div>
  </Layout>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/parts" element={<ProductList />} />
            <Route path="/parts/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />

            {/* Protected Routes (Needs specific guard logic) */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
