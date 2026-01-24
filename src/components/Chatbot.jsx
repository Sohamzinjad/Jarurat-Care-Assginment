import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Bot } from 'lucide-react';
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
        <div className="chatbot-container">
            {/* Chat Window */}
            {isOpen && (
                <div className="glass-panel chatbot-window">
                    {/* Header */}
                    <div className="chatbot-header">
                        <div style={{ background: 'white', padding: '6px', borderRadius: '50%', color: 'var(--primary-color)' }}>
                            <Bot size={20} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1rem', marginBottom: '2px', color: 'white' }}>MediBot Support</h4>
                            <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>AI Assistant (Online)</p>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="chatbot-messages">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`chat-message ${msg.sender}`}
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
                    <div className="chatbot-options">
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}>Suggested Questions:</p>
                        <div className="flex flex-col gap-xs">
                            {faqOptions.map((option, idx) => (
                                <button
                                    key={idx}
                                    className="btn-outline chat-option-btn"
                                    onClick={() => handleOptionClick(option)}
                                    disabled={isTyping}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Action Button */}
            <button
                onClick={toggleChat}
                className="chatbot-fab"
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
            </button>
        </div>
    );
};

export default Chatbot;
