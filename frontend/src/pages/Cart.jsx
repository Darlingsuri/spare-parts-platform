import React, { useContext } from 'react'; // Fixed import syntax
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);

    if (cartItems.length === 0) {
        return (
            <Layout>
                <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
                    <h1>Your Cart is Empty</h1>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>Looks like you haven't added any spare parts yet.</p>
                    <Link to="/parts" className="btn btn-primary">Browse Parts</Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="container">
                <h1 style={{ marginBottom: '2rem' }}>Shopping Cart</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                    {/* Cart Items */}
                    <div className="card">
                        {cartItems.map(item => (
                            <div key={item.id} style={{ display: 'flex', gap: '1rem', padding: '1rem 0', borderBottom: '1px solid var(--color-border)' }}>
                                <div style={{ width: '80px', height: '80px', background: '#f1f5f9', borderRadius: 'var(--radius-md)' }}>
                                    {/* Image Placeholder */}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                                    <div style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>SKU: {item.sku}</div>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                                    <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <button className="btn" style={{ padding: '0.25rem' }} onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                            <Minus size={14} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button className="btn" style={{ padding: '0.25rem' }} onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', fontSize: '0.875rem', textDecoration: 'underline', cursor: 'pointer' }}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Checkout Summary */}
                    <div>
                        <div className="card">
                            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Order Summary</h2>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
                                <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%' }}>
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Cart;
