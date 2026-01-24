import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartPulse, Menu, X, UserPlus, FileText, Home } from 'lucide-react';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-panel navbar-sticky">
            <div className="container flex justify-between items-center navbar-container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <div className="logo-icon-wrapper">
                        <HeartPulse size={24} />
                    </div>
                    <span>MediHelp<span className="logo-suffix">NGO</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="navbar-desktop-menu">
                    <NavLink to="/" icon={<Home size={18} />} label="Home" active={isActive('/')} />
                    <NavLink to="/patient-request" icon={<FileText size={18} />} label="Get Support" active={isActive('/patient-request')} />
                    <NavLink to="/volunteer-register" icon={<UserPlus size={18} />} label="Volunteer" active={isActive('/volunteer-register')} />

                    <button className="btn btn-primary btn-donate">
                        Donate Now
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="btn btn-outline navbar-mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="animate-fade-in mobile-menu-container">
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
        className="nav-link"
        style={{
            color: active ? 'var(--primary-color)' : 'var(--text-secondary)',
            fontWeight: active ? '600' : '500',
        }}
    >
        {icon}
        {label}
        {active && (
            <span className="nav-link-indicator" />
        )}
    </Link>
);

export default Navbar;
