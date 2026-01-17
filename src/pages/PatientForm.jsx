import React, { useState } from 'react';
import { Send, FileText, Loader2, Sparkles, CheckCircle } from 'lucide-react';

const PatientForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        symptoms: '',
        urgency: 'medium', // low, medium, high
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [summary, setSummary] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSummary(null);

        // Simulate AI Processing Delay
        setTimeout(() => {
            setIsSubmitting(false);
            // Generate simulated summary
            const simulatedSummary = {
                urgencyScore: formData.urgency === 'high' ? 'High Impact' : formData.urgency === 'medium' ? 'Moderate Priority' : 'Standard Queue',
                category: formData.symptoms.toLowerCase().includes('pain') ? 'Pain Management' : 'General Inquiry',
                suggestedAction: formData.urgency === 'high' ? 'Immediate Specialist Referral' : 'Schedule Nurse Consultation',
                aiAnalysis: `Request analyzed. Patient ${formData.name} describes symptoms indicative of ${formData.symptoms.split(' ')[0] || 'general issue'}. Recommended assigning to ${formData.urgency === 'high' ? 'Emergency' : 'General'} unit.`
            };
            setSummary(simulatedSummary);
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 2000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem 4rem', maxWidth: '800px' }}>
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Patient Support Request</h2>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-md">

                        <div className="grid grid-cols-2 gap-md">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="form-input"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    className="form-input"
                                    value={formData.age}
                                    onChange={handleChange}
                                    placeholder="45"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Urgency Level</label>
                            <select name="urgency" className="form-select" value={formData.urgency} onChange={handleChange}>
                                <option value="low">Low - General Checkup</option>
                                <option value="medium">Medium - Discomfort/Pain</option>
                                <option value="high">High - Urgent Assistance Needed</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Symptoms / Details</label>
                            <textarea
                                name="symptoms"
                                className="form-textarea"
                                rows="4"
                                required
                                value={formData.symptoms}
                                onChange={handleChange}
                                placeholder="Describe your condition..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '1rem' }}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} /> Generating AI Summary...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={18} /> Submit & Analyze
                                </>
                            )}
                        </button>

                    </div>
                </form>
            </div>

            {/* AI Summary Result */}
            {summary && (
                <div className="animate-fade-in" style={{ marginTop: '2rem' }}>
                    <div className="glass-card" style={{
                        borderLeft: `4px solid var(--primary-color)`,
                        background: 'white'
                    }}>
                        <div className="flex items-center gap-md" style={{ marginBottom: '1rem' }}>
                            <div style={{ padding: '0.5rem', background: 'var(--bg-color)', borderRadius: '50%', color: 'var(--primary-color)' }}>
                                <BotIcon />
                            </div>
                            <h3 style={{ fontSize: '1.25rem' }}>AI Auto-Summary</h3>
                        </div>

                        <div className="grid grid-cols-2 gap-md" style={{ marginBottom: '1rem' }}>
                            <div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Priority</span>
                                <p style={{ fontWeight: '600', color: formData.urgency === 'high' ? 'var(--danger-color)' : 'var(--success-color)' }}>
                                    {summary.urgencyScore}
                                </p>
                            </div>
                            <div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</span>
                                <p style={{ fontWeight: '600' }}>{summary.category}</p>
                            </div>
                        </div>

                        <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '0.5rem', marginBottom: '1rem' }}>
                            <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{summary.aiAnalysis}"</p>
                        </div>

                        <div className="flex items-center gap-xs" style={{ color: 'var(--secondary-color)', fontSize: '0.9rem', fontWeight: '500' }}>
                            <CheckCircle size={16} />
                            <span>Recommended Action: {summary.suggestedAction}</span>
                        </div>

                        <div style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--bg-color)', fontSize: '0.75rem', color: 'var(--text-secondary)', fontStyle: 'italic', textAlign: 'center' }}>
                            AI-generated insights are for assistance only and not a medical diagnosis.
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

const BotIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"></path>
        <rect x="2" y="8" width="20" height="16" rx="2" ry="2"></rect>
        <line x1="9" y1="2" x2="9" y2="4"></line>
        <line x1="15" y1="2" x2="15" y2="4"></line>
        <line x1="9" y1="12" x2="9" y2="12.01"></line>
        <line x1="15" y1="12" x2="15" y2="12.01"></line>
    </svg>
)

export default PatientForm;
