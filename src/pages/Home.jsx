import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Users, ArrowRight, ShieldCheck } from 'lucide-react';

const Home = () => {
    return (
        <div style={{ paddingTop: '2rem' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '4rem 1rem 6rem' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    background: 'rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '2rem',
                    color: 'var(--primary-color)',
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                    fontSize: '0.9rem',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    ✨ AI-Powered Healthcare Support
                </div>

                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-color) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.1
                }}>
                    Modern Care for<br />Those Who Need It Most
                </h1>

                <p style={{
                    maxWidth: '600px',
                    margin: '0 auto 2.5rem',
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)'
                }}>
                    Connecting patients with vital resources and volunteers through intelligent, automated matching.
                </p>

                <div className="flex justify-center gap-md" style={{ flexWrap: 'wrap' }}>
                    <Link to="/patient-request" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
                        Get Support <ArrowRight size={20} />
                    </Link>
                    <Link to="/volunteer-register" className="btn btn-secondary" style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}>
                        Join as Volunteer
                    </Link>
                </div>
            </section>

            {/* Stats / Features Grid */}
            <section className="container">
                <div className="grid grid-cols-2 gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

                    <div className="glass-card">
                        <div style={{
                            width: '48px', height: '48px',
                            background: 'rgba(34, 211, 238, 0.1)',
                            color: 'var(--primary-color)',
                            borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <Activity size={24} />
                        </div>
                        <h3>Smart Triage</h3>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            Our AI analyzes requests instantly to prioritize urgent cases and route them to the right specialists.
                        </p>
                    </div>

                    <div className="glass-card">
                        <div style={{
                            width: '48px', height: '48px',
                            background: 'rgba(59, 130, 246, 0.1)',
                            color: 'var(--secondary-color)',
                            borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <Users size={24} />
                        </div>
                        <h3>Volunteer Matching</h3>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            We automatically match volunteer skills with patient needs to ensure the most effective support.
                        </p>
                    </div>

                    <div className="glass-card">
                        <div style={{
                            width: '48px', height: '48px',
                            background: 'rgba(16, 185, 129, 0.1)',
                            color: 'var(--success-color)',
                            borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            marginBottom: '1rem'
                        }}>
                            <ShieldCheck size={24} />
                        </div>
                        <h3>Verified NGOs</h3>
                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                            Partnered with trusted organizations to guarantee safety and reliability for all users.
                        </p>
                    </div>

                </div>
            </section>

            <div style={{ height: '4rem' }}></div>
        </div>
    );
};

export default Home;
