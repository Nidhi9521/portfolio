import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
    const [ref, isVisible] = useScrollAnimation();
    const formRef = useRef();
    const [status, setStatus] = useState(null); // 'success' | 'error' | 'sending'
    const [formData, setFormData] = useState({
        from_name: '',
        from_email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            // NOTE: User needs to set up EmailJS account and replace these IDs
            // 1. Sign up at https://www.emailjs.com/
            // 2. Create an email service (Gmail recommended)
            // 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
            // 4. Replace the service ID, template ID, and public key below
            await emailjs.sendForm(
                'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
                'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
                formRef.current,
                'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
            );
            setStatus('success');
            setFormData({ from_name: '', from_email: '', subject: '', message: '' });
            setTimeout(() => setStatus(null), 5000);
        } catch {
            setStatus('error');
            setTimeout(() => setStatus(null), 5000);
        }
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                    <p className="section-subtitle">
                        Have a project in mind or want to collaborate? I'd love to hear from you!
                    </p>
                </div>

                <div
                    className={`contact-wrapper animate-on-scroll ${isVisible ? 'visible' : ''}`}
                    ref={ref}
                >
                    <div className="contact-info">
                        <h3>Let's build something amazing together</h3>
                        <p>
                            I'm always excited to work on new projects and challenges. Whether you need a
                            full-stack application, a robust API, or a mobile app — feel free to reach out.
                            I'll get back to you within 24 hours.
                        </p>

                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">📧</div>
                                <div className="contact-detail-text">
                                    <div className="contact-detail-label">Email</div>
                                    <div className="contact-detail-value">
                                        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                                    </div>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">📱</div>
                                <div className="contact-detail-text">
                                    <div className="contact-detail-label">Phone</div>
                                    <div className="contact-detail-value">
                                        <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                                    </div>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-detail-icon">📍</div>
                                <div className="contact-detail-text">
                                    <div className="contact-detail-label">Location</div>
                                    <div className="contact-detail-value">{personalInfo.location}</div>
                                </div>
                            </div>
                        </div>

                        <div className="contact-social">
                            <a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="LinkedIn"
                            >
                                💼
                            </a>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                title="Email"
                            >
                                📧
                            </a>
                        </div>
                    </div>

                    <form
                        className="contact-form glass-card"
                        ref={formRef}
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <label className="form-label" htmlFor="from_name">Your Name</label>
                            <input
                                className="form-input"
                                type="text"
                                id="from_name"
                                name="from_name"
                                placeholder="John Doe"
                                value={formData.from_name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="from_email">Your Email</label>
                            <input
                                className="form-input"
                                type="email"
                                id="from_email"
                                name="from_email"
                                placeholder="john@example.com"
                                value={formData.from_email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="subject">Subject</label>
                            <input
                                className="form-input"
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="Project Collaboration"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="message">Message</label>
                            <textarea
                                className="form-textarea"
                                id="message"
                                name="message"
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary form-submit"
                            disabled={status === 'sending'}
                        >
                            {status === 'sending' ? '⏳ Sending...' : '🚀 Send Message'}
                        </button>

                        {status === 'success' && (
                            <div className="form-status success">
                                ✅ Message sent successfully! I'll get back to you soon.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="form-status error">
                                ❌ Oops! Something went wrong. Please try again or email me directly.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
