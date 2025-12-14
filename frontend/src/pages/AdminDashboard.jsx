import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../services/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    const [parts, setParts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchParts();
    }, []);

    const fetchParts = async () => {
        try {
            // Assuming public endpoint for now, but admin should see all
            const response = await api.get('/products/parts');
            setParts(response.data);
        } catch (error) {
            console.error("Error fetching parts", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h1>Inventory Management</h1>
                    <button className="btn btn-primary">
                        <Plus size={18} /> Add New Part
                    </button>
                </div>

                <div className="card" style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                        <thead>
                            <tr style={{ background: 'var(--color-bg-body)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem' }}>SKU</th>
                                <th style={{ padding: '1rem' }}>Product Name</th>
                                <th style={{ padding: '1rem' }}>Price</th>
                                <th style={{ padding: '1rem' }}>Stock</th>
                                <th style={{ padding: '1rem' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={{ padding: '1rem', textAlign: 'center' }}>Loading inventory...</td></tr>
                            ) : parts.length === 0 ? (
                                <tr><td colSpan="5" style={{ padding: '1rem', textAlign: 'center' }}>No parts found.</td></tr>
                            ) : parts.map((part) => (
                                <tr key={part.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '1rem' }}>{part.sku}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: 500 }}>{part.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{part.category || 'Spare Part'}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>₹{part.price}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.5rem',
                                            borderRadius: 'var(--radius-sm)',
                                            background: part.stock_quantity < part.low_stock_threshold ? '#fee2e2' : '#dcfce7',
                                            color: part.stock_quantity < part.low_stock_threshold ? '#991b1b' : '#166534',
                                            fontSize: '0.875rem',
                                            fontWeight: 600
                                        }}>
                                            {part.stock_quantity}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button className="btn" style={{ padding: '0.5rem' }}><Edit size={16} /></button>
                                            <button className="btn" style={{ padding: '0.5rem', color: 'red' }}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </Layout>
    );
};

export default AdminDashboard;
