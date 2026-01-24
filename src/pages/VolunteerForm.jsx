import React, { useState } from 'react';
import { UserPlus, Star, Check } from 'lucide-react';

const VolunteerForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate scoring logic
        const calculatedScore = Math.floor(Math.random() * 20) + 80; // 80-99
        setScore(calculatedScore);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="container form-container" style={{ textAlign: 'center' }}>
                <div className="glass-panel form-panel" style={{ padding: '3rem 2rem' }}>
                    <div style={{
                        width: '80px', height: '80px',
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: 'var(--success-color)',
                        borderRadius: '50%',
                        margin: '0 auto 1.5rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Check size={40} />
                    </div>
                    <h2>Welcome Aboard!</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Thanks for registering. Based on your skills, our AI has calculated a strong match for our opportunities.
                    </p>

                    <div style={{
                        background: 'linear-gradient(135deg, var(--bg-color), white)',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        border: '1px solid var(--primary-light)'
                    }}>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>AI Matching Score</p>
                        <div className="flex items-center justify-center gap-xs ai-match-score">
                            {score}% <Star fill="currentColor" size={24} style={{ color: 'var(--warning-color)' }} />
                        </div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>High compatibility with "Emergency Response" unit.</p>
                        <p style={{ fontSize: '0.7rem', marginTop: '1rem', color: 'var(--text-secondary)', fontStyle: 'italic', opacity: 0.8 }}>
                            AI-generated insights are for assistance only.
                        </p>
                    </div>

                    <button
                        className="btn btn-outline"
                        style={{ marginTop: '2rem' }}
                        onClick={() => setSubmitted(false)}
                    >
                        Register Another
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container form-container">
            <h2 className="form-title">Join as a Volunteer</h2>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Help us make a difference. Fill out the form below.
            </p>

            <div className="glass-panel form-panel">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-input" required placeholder="Jane Smith" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-input" required placeholder="jane@example.com" />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Area of Expertise</label>
                        <select className="form-select">
                            <option>Medical Professional (Doctor/Nurse)</option>
                            <option>Paramedic / EMT</option>
                            <option>Counseling / Psychology</option>
                            <option>Logistics & Driver</option>
                            <option>General Support</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Availability</label>
                        <div className="flex gap-md">
                            <label className="flex items-center gap-xs">
                                <input type="checkbox" /> Weekdays
                            </label>
                            <label className="flex items-center gap-xs">
                                <input type="checkbox" /> Weekends
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary submit-btn">
                        <UserPlus size={18} /> Complete Registration
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VolunteerForm;
