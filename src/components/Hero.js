import React from 'react';

const Hero = () => {
    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero" id="home">
            <div className="container">
                <h1>FarmRent AI: Where Fair Farming Meets Smart Tech</h1>
                <p>Unlock the true value of your land with AI-powered rent estimates across all Illinois counties. Now with free tools like crop share comparisons and profit calculators – no strings attached, just good old farm sense. Export your results as PDF or spreadsheet for easy record-keeping.</p>
                <a href="#demo" className="btn btn-light btn-lg" onClick={(e) => scrollToSection(e, 'demo')}>
                    Discover Your Land's Worth
                </a>
            </div>
        </section>
    );
};

export default Hero;

