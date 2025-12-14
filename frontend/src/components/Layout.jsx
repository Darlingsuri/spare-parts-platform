import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, PackageSearch, Settings } from 'lucide-react';

const Layout = ({ children }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="layout">
            <header className="navbar" style={{
                background: 'var(--color-bg-surface)',
                borderBottom: '1px solid var(--color-border)',
                padding: '1rem 0',
                position: 'sticky',
                top: 0,
                zIndex: 10
            }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Logo */}
                    <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <PackageSearch size={32} />
                        <span>SpareParts<span style={{ color: 'var(--color-accent)' }}>Pro</span></span>
                    </Link>

                    {/* Navigation */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <Link to="/parts" style={{ fontWeight: 500 }}>Browse Parts</Link>
                        {user?.role === 'admin' && (
                            <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-accent)' }}>
                                <Settings size={18} /> Admin Portal
                            </Link>
                        )}
                    </nav>

                    {/* User Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {user ? (
                            <>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <User size={20} />
                                    <span style={{ fontWeight: 500 }}>{user.full_name}</span>
                                </div>
                                <button onClick={handleLogout} className="btn" style={{ padding: '0.5rem' }} title="Logout">
                                    <LogOut size={20} />
                                </button>
                            </>
                        ) : (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <Link to="/login" className="btn">Login</Link>
                                <Link to="/register" className="btn btn-primary">Register</Link>
                            </div>
                        )}
                        <Link to="/cart" className="btn btn-accent" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                            <ShoppingCart size={20} />
                        </Link>
                    </div>
                </div>
            </header>

            <main style={{ flex: 1, padding: '2rem 0' }}>
                {children}
            </main>

            <footer style={{ background: 'var(--color-primary)', color: 'white', padding: '2rem 0', marginTop: 'auto' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <p>&copy; {new Date().getFullYear()} SparePartsPro. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
