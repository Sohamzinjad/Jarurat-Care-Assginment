import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import '../index.css';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm MediBot. How can I assist you today?", sender: 'bot' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const toggleChat = () => setIsOpen(!isOpen);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isOpen]);

    const handleOptionClick = (option) => {
        // User message
        const userMsg = { id: Date.now(), text: option.label, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        // Simulate AI delay
        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                text: option.response,
                sender: 'bot'
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const faqOptions = [
        { label: "How do I request support?", response: "You can request support by navigating to the 'Get Support' page and filling out the patient request form. Our team will review it shortly." },
        { label: "Can I volunteer remotely?", response: "Yes! We have many remote volunteering opportunities. Check the 'Volunteer' page for more details." },
        { label: "Is this service free?", response: "Absolutely. MediHelpNGO provides free healthcare support to those in need, funded by generous donations." },
    ];

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={toggleChat}
                className="btn-primary"
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    borderRadius: '50%',
                    width: '60px',
                    height: '60px',
                    boxShadow: 'var(--shadow-glow)',
                    zIndex: 1000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0
                }}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div
                    className="glass-panel animate-fade-in"
                    style={{
                        position: 'fixed',
                        bottom: '7rem',
                        right: '2rem',
                        width: '350px',
                        maxWidth: 'calc(100vw - 4rem)',
                        height: '500px',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden'
                    }}
                >
                    {/* Header */}
                    <div style={{
                        padding: '1rem',
                        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                    }}>
                        <div style={{ background: 'white', padding: '6px', borderRadius: '50%', color: 'var(--primary-color)' }}>
                            <Bot size={20} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1rem', marginBottom: '2px', color: 'white' }}>MediBot Support</h4>
                            <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>AI Assistant (Online)</p>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                style={{
                                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    background: msg.sender === 'user' ? 'var(--primary-color)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '1rem',
                                    borderBottomRightRadius: msg.sender === 'user' ? '2px' : '1rem',
                                    borderBottomLeftRadius: msg.sender === 'bot' ? '2px' : '1rem',
                                    maxWidth: '80%',
                                    boxShadow: 'var(--shadow-sm)',
                                    fontSize: '0.95rem'
                                }}
                            >
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', background: 'white', padding: '0.5rem 1rem', borderRadius: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                MediBot is typing...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input / Options Area */}
                    <div style={{ padding: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)', background: 'rgba(255,255,255,0.5)' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Suggested Questions:</p>
                        <div className="flex flex-col gap-xs">
                            {faqOptions.map((option, idx) => (
                                <button
                                    key={idx}
                                    className="btn-outline"
                                    onClick={() => handleOptionClick(option)}
                                    disabled={isTyping}
                                    style={{
                                        textAlign: 'left',
                                        fontSize: '0.85rem',
                                        padding: '0.5rem',
                                        justifyContent: 'flex-start',
                                        borderColor: 'var(--primary-light)',
                                        color: 'var(--primary-color)',
                                        background: 'white'
                                    }}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Chatbot;
