import React from 'react';

const Privacy = () => {
    return (
        <section id="privacy" className="privacy-section py-5 section">
            <div className="container">
                <h2 className="text-center mb-4">Guarding Your Harvest: Our Privacy Promise</h2>
                <p>We get it – sharing farm details feels personal. That's why we've built FarmRent AI like a trusted neighbor: transparent and secure.</p>
                <ul>
                    <li>Opt-in magic: Share anonymously if you wish, helping the community without a trace back to you.</li>
                    <li>Fort Knox for data: Encrypted, aggregated, and deletable at your say-so. GDPR/CCPA? We've got it covered.</li>
                    <li>No sneaky business: Your info fuels better estimates for all – never sold or shared.</li>
                </ul>
                <p className="quote">"In farming, as in life, privacy nurtures growth." - Anonymous Farmer</p>
            </div>
        </section>
    );
};

export default Privacy;

