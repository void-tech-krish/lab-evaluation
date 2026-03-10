import React, { useState, useCallback } from 'react';
import HeavyComponent from '../components/HeavyComponent';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Controlled component handler
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error of field when typed in
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    // Validation pipeline
    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim() || formData.name.length < 3) {
            newErrors.name = 'Name must be at least 3 characters long.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
        if (!formData.message.trim()) {
            newErrors.message = 'Message cannot be empty.';
        }
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setIsSubmitted(false);
        } else {
            setErrors({});
            setIsSubmitted(true);
            // Simulate API call
            console.log('Form data submitted:', formData);
            setFormData({ name: '', email: '', message: '' });
        }
    };

    return (
        <div className="page-container">
            <h2>Contact Us</h2>
            <p>Please fill out the form below. Only authenticated users can see this page.</p>

            {isSubmitted && <div className="success-msg">Thank you! Your message has been sent.</div>}

            <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error-input' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error-input' : ''}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                    <label>Message</label>
                    <textarea
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        className={errors.message ? 'error-input' : ''}
                    />
                    {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn-primary">Send Message</button>
            </form>

            {/* Render boundary demonstrator: this component will not re-render as you type */}
            <HeavyComponent title="Static Profile Info (Should render only once)" />
        </div>
    );
};

export default Contact;
