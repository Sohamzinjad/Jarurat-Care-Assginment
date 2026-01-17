import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, X, UserPlus, FileText, Home } from 'lucide-react';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: '1rem',
            margin: '0 1rem',
            zIndex: 100,
            borderRadius: 'var(--border-radius-lg)'
        }}>
            <div className="container flex justify-between items-center" style={{ height: '70px' }}>
                {/* Logo */}
                <Link to="/" className="flex items-center gap-md" style={{ color: 'var(--primary-color)', fontWeight: 'bold', fontSize: '1.25rem' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
                        padding: '8px',
                        borderRadius: '12px',
                        color: 'white',
                        display: 'flex'
                    }}>
                        <HeartPulse size={24} />
                    </div>
                    <span>MediHelp<span style={{ color: 'var(--text-secondary)', fontWeight: '400' }}>NGO</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="flex items-center gap-lg" style={{ display: window.innerWidth > 768 ? 'flex' : 'none' }}>
                    <NavLink to="/" icon={<Home size={18} />} label="Home" active={isActive('/')} />
                    <NavLink to="/patient-request" icon={<FileText size={18} />} label="Get Support" active={isActive('/patient-request')} />
                    <NavLink to="/volunteer-register" icon={<UserPlus size={18} />} label="Volunteer" active={isActive('/volunteer-register')} />

                    <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                        Donate Now
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="btn btn-outline"
                    style={{ display: window.innerWidth <= 768 ? 'block' : 'none', border: 'none' }}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div style={{ padding: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)' }} className="animate-fade-in">
                    <div className="flex flex-col gap-md">
                        <Link to="/" className="mobile-link" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/patient-request" className="mobile-link" onClick={() => setIsOpen(false)}>Get Support</Link>
                        <Link to="/volunteer-register" className="mobile-link" onClick={() => setIsOpen(false)}>Volunteer</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

const NavLink = ({ to, icon, label, active }) => (
    <Link
        to={to}
        className="flex items-center gap-xs"
        style={{
            color: active ? 'var(--primary-color)' : 'var(--text-secondary)',
            fontWeight: active ? '600' : '500',
            position: 'relative',
            padding: '0.5rem'
        }}
    >
        {icon}
        {label}
        {active && (
            <span style={{
                position: 'absolute',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'var(--primary-color)'
            }} />
        )}
    </Link>
);

export default Navbar;
