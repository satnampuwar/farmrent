import React, { useState } from 'react';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const SignupSection = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/api/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage('Thank you for signing up! We\'ll keep you updated.');
                setEmail('');
            } else {
                setMessage(data.error || 'An error occurred. Please try again.');
            }
        } catch (error) {
            setMessage('Failed to submit. Please check your connection and try again.');
            console.error('Error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="signup" className="py-5 section">
            <div className="container text-center">
                <h2>Grow with Us: Stay in the Loop</h2>
                <p style={{ fontSize: '1.1rem', color: '#666', marginBottom: '30px' }}>
                    Join our community of forward-thinking farmers and landlords. Get updates on trends, launches, and tips straight from the field.
                </p>
                <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '450px' }}>
                    <input
                        type="email"
                        name="email"
                        className="form-control mb-2"
                        placeholder="Your email (we promise, no weeds)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    {message && (
                        <div className={`alert ${message.includes('Thank you') ? 'alert-success' : 'alert-danger'}`} role="alert">
                            {message}
                        </div>
                    )}
                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Submitting...' : 'Sow the Seed'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default SignupSection;

