import React from 'react';

const Features = () => {
    return (
        <section id="features" className="py-5 section">
            <div className="container">
                <h2 className="text-center mb-4">What Makes Us Bloom</h2>
                <p className="quote text-center">
                    "Like tending to a bountiful harvest, we've crafted tools that grow with you – all free, no strings." - The FarmRent Team
                </p>
                <div className="row">
                    <div className="col-md-4 text-center mb-4">
                        <div>
                            <div className="feature-icon">🌱</div>
                            <h3>Intelligent Rent Predictions</h3>
                            <p>Harness AI to forecast per-acre rents based on soil productivity, market vibes, and property size – because bigger plots often mean smarter deals.</p>
                        </div>
                    </div>
                    <div className="col-md-4 text-center mb-4">
                        <div>
                            <div className="feature-icon">🗺️</div>
                            <h3>Explore with Ease</h3>
                            <p>Dive into interactive maps and calculators that bring county insights to life, like a virtual stroll through golden cornfields.</p>
                        </div>
                    </div>
                    <div className="col-md-4 text-center mb-4">
                        <div>
                            <div className="feature-icon">🔒</div>
                            <h3>Privacy as Sacred as the Soil</h3>
                            <p>Your data stays yours – anonymous sharing, ironclad security, because trust is the root of great partnerships.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;

