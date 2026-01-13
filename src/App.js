import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Privacy from './components/Privacy';
import RentEstimator from './components/RentEstimator';
import CropShareCalculator from './components/CropShareCalculator';
import ProfitLossCalculator from './components/ProfitLossCalculator';
import InsuranceCalculator from './components/InsuranceCalculator';
import NotificationSection from './components/NotificationSection';
import MapSection from './components/MapSection';
import SignupSection from './components/SignupSection';
import JoinSection from './components/JoinSection';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        // Load Bootstrap JS
        const bootstrapScript = document.createElement('script');
        bootstrapScript.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
        bootstrapScript.async = true;
        document.body.appendChild(bootstrapScript);

        return () => {
            document.body.removeChild(bootstrapScript);
        };
    }, []);

    return (
        <div className="App">
            <Navbar />
            <Hero />
            <Features />
            <Privacy />
            <RentEstimator />
            <CropShareCalculator />
            <ProfitLossCalculator />
            <InsuranceCalculator />
            <NotificationSection />
            <MapSection />
            <SignupSection />
            <JoinSection />
            <Footer />
        </div>
    );
}

export default App;

