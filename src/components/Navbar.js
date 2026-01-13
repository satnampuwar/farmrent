import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (e, sectionId) => {
        e.preventDefault();
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu
        setIsMenuOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            const navbar = document.querySelector('.navbar');
            const menu = document.getElementById('navbarNav');
            if (isMenuOpen && navbar && !navbar.contains(event.target) && menu && !menu.contains(event.target)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener('click', handleClickOutside);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    return (
        <nav className="navbar navbar-expand-lg navbar-light fixed-top">
            <div className="container">
                <a className="navbar-brand" href="#home" onClick={(e) => scrollToSection(e, 'home')}>
                    <span style={{ fontSize: '1.3rem', marginRight: '8px' }}>🌾</span>
                    FarmRent AI
                </a>
                <button 
                    className={`navbar-toggler ${isMenuOpen ? 'active menu-open' : ''}`}
                    type="button" 
                    onClick={toggleMenu}
                    aria-controls="navbarNav"
                    aria-expanded={isMenuOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="hamburger-box">
                        <span className="hamburger-inner"></span>
                    </span>
                </button>
                <div className={`navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <a className="nav-link" href="#features" onClick={(e) => scrollToSection(e, 'features')}>
                                Features
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#privacy" onClick={(e) => scrollToSection(e, 'privacy')}>
                                Privacy
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#demo" onClick={(e) => scrollToSection(e, 'demo')}>
                                Rent Estimator
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#crop-share" onClick={(e) => scrollToSection(e, 'crop-share')}>
                                Crop Share
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#profit-loss" onClick={(e) => scrollToSection(e, 'profit-loss')}>
                                Profit/Loss
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#insurance" onClick={(e) => scrollToSection(e, 'insurance')}>
                                Insurance
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#map" onClick={(e) => scrollToSection(e, 'map')}>
                                Map
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#notification" onClick={(e) => scrollToSection(e, 'notification')}>
                                Notify
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#signup" onClick={(e) => scrollToSection(e, 'signup')}>
                                Signup
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#join" onClick={(e) => scrollToSection(e, 'join')}>
                                Join
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

