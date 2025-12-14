import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';
import { Search, Filter, ShoppingCart } from 'lucide-react';

const ProductList = () => {
    const [parts, setParts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchParts();
    }, []);

    const fetchParts = async () => {
        try {
            const response = await api.get('/products/parts');
            setParts(response.data);
        } catch (error) {
            console.error("Error fetching parts", error);
        } finally {
            setLoading(false);
        }
    };

    const filteredParts = parts.filter(part =>
        part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Layout>
            <div className="container">
                {/* Header & Search */}
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ marginBottom: '1rem' }}>Browse Parts</h1>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="Search by part name, SKU, or model..."
                                className="input"
                                style={{ paddingLeft: '2.5rem' }}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Search size={20} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                        </div>
                        <button className="btn" style={{ background: 'white', border: '1px solid var(--color-border)' }}>
                            <Filter size={18} /> Filters
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>Loading products...</div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {filteredParts.map(part => (
                            <div key={part.id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <div style={{
                                    height: '200px',
                                    background: '#f1f5f9',
                                    borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
                                    marginBottom: '1rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-text-muted)'
                                }}>
                                    {part.image_url ? <img src={part.image_url} alt={part.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <PackageSearch size={48} />}
                                </div>

                                <h3 style={{ marginBottom: '0.5rem' }}>{part.name}</h3>
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginBottom: '1rem', flex: 1 }}>
                                    SKU: {part.sku}
                                </p>

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>₹{part.price}</span>
                                    <Link to={`/parts/${part.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};
import { PackageSearch } from 'lucide-react';

export default ProductList;
