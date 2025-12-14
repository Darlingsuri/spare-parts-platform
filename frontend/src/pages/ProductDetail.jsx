import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';
import { ShoppingCart, CheckCircle, AlertTriangle } from 'lucide-react';
// import { CartContext } from '../context/CartContext'; // To be implemented

const ProductDetail = () => {
    const { id } = useParams();
    const [part, setPart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPart();
    }, [id]);

    const fetchPart = async () => {
        try {
            const response = await api.get(`/products/parts/${id}`);
            setPart(response.data);
        } catch (error) {
            console.error("Error fetching part details", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Layout><div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div></Layout>;
    if (!part) return <Layout><div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Product not found</div></Layout>;

    return (
        <Layout>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', marginTop: '2rem' }}>
                    {/* Image Section */}
                    <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {/* Placeholder for real image */}
                        <div style={{ width: '100%', aspectRatio: '1/1', background: '#f8fafc', borderRadius: 'var(--radius-md)' }}></div>
                    </div>

                    {/* Details Section */}
                    <div>
                        <div style={{ marginBottom: '1rem' }}>
                            <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600 }}>
                                {part.category || 'Spare Part'}
                            </span>
                        </div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>{part.name}</h1>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '2rem' }}>₹{part.price}</p>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '0.5rem' }}>Description</h3>
                            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                                {part.description || 'No description available for this product.'}
                            </p>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '0.5rem' }}>Compatibility</h3>
                            {/* Compatibility logic here usually */}
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-text-muted)' }}>
                                <CheckCircle size={18} color="green" />
                                <span>Check your appliance model number to ensure fit.</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="btn btn-primary" style={{ flex: 1, fontSize: '1.1rem', padding: '1rem' }}>
                                <ShoppingCart size={20} /> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ProductDetail;
