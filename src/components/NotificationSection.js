import React, { useState } from 'react';
import { countySPI } from '../data/countyData';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const NotificationSection = () => {
    const [landlordForm, setLandlordForm] = useState({
        county: '',
        spi: '',
        acres: '',
        asking_price: '',
        email: ''
    });
    const [farmerForm, setFarmerForm] = useState({
        county: '',
        offered_price: '',
        email: ''
    });
    const [landlordMessage, setLandlordMessage] = useState('');
    const [farmerMessage, setFarmerMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState({ landlord: false, farmer: false });

    const countyOptions = Object.keys(countySPI).sort().map(countyName => (
        <option key={countyName} value={countyName}>
            {countyName} (SPI: {countySPI[countyName]})
        </option>
    ));

    const handleLandlordSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting({ ...isSubmitting, landlord: true });
        setLandlordMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/api/landlord`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    county: landlordForm.county,
                    spi: landlordForm.spi ? parseInt(landlordForm.spi) : null,
                    acres: landlordForm.acres ? parseInt(landlordForm.acres) : null,
                    asking_price: parseInt(landlordForm.asking_price),
                    email: landlordForm.email
                })
            });

            const data = await response.json();

            if (response.ok) {
                setLandlordMessage('Success! Your land has been posted. You will receive email notifications when farmers match your price.');
                setLandlordForm({ county: '', spi: '', acres: '', asking_price: '', email: '' });
            } else {
                setLandlordMessage(data.error || 'An error occurred. Please try again.');
            }
        } catch (error) {
            setLandlordMessage('Failed to submit. Please check your connection and try again.');
            console.error('Error:', error);
        } finally {
            setIsSubmitting({ ...isSubmitting, landlord: false });
        }
    };

    const handleFarmerSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting({ ...isSubmitting, farmer: true });
        setFarmerMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/api/farmer`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    county: farmerForm.county,
                    offered_price: parseInt(farmerForm.offered_price),
                    email: farmerForm.email
                })
            });

            const data = await response.json();

            if (response.ok) {
                setFarmerMessage(`Success! Your interest has been submitted. ${data.matches || 0} landlord(s) will be notified.`);
                setFarmerForm({ county: '', offered_price: '', email: '' });
            } else {
                setFarmerMessage(data.error || 'An error occurred. Please try again.');
            }
        } catch (error) {
            setFarmerMessage('Failed to submit. Please check your connection and try again.');
            console.error('Error:', error);
        } finally {
            setIsSubmitting({ ...isSubmitting, farmer: false });
        }
    };

    return (
        <section id="notification" className="py-5 section tool-section">
            <div className="container">
                <h2 className="text-center mb-4">Notification Function for Landlords and Farmers</h2>
                <p className="tool-desc">
                    Landlords: Post your land details and asking price. Farmers: Express interest in a county with your offered price. We'll match and notify landlords when farmers are willing to pay the given price or more via email.
                </p>
                <div className="row">
                    <div className="col-md-6 mb-4">
                        <h3 className="text-center mb-3">Landlord Post Land</h3>
                        <form onSubmit={handleLandlordSubmit} className="calculator">
                            <label htmlFor="landlord-county">County:</label>
                            <select
                                id="landlord-county"
                                name="county"
                                className="form-control mb-2"
                                value={landlordForm.county}
                                onChange={(e) => setLandlordForm({ ...landlordForm, county: e.target.value })}
                                required
                            >
                                <option value="">--Select County--</option>
                                {countyOptions}
                            </select>
                            <label htmlFor="landlord-spi">SPI:</label>
                            <input
                                type="number"
                                id="landlord-spi"
                                name="spi"
                                className="form-control mb-2"
                                placeholder="e.g., 131"
                                value={landlordForm.spi}
                                onChange={(e) => setLandlordForm({ ...landlordForm, spi: e.target.value })}
                            />
                            <label htmlFor="landlord-acres">Acres:</label>
                            <input
                                type="number"
                                id="landlord-acres"
                                name="acres"
                                className="form-control mb-2"
                                placeholder="e.g., 100"
                                value={landlordForm.acres}
                                onChange={(e) => setLandlordForm({ ...landlordForm, acres: e.target.value })}
                            />
                            <label htmlFor="asking-price">Asking Price ($/acre):</label>
                            <input
                                type="number"
                                id="asking-price"
                                name="asking_price"
                                className="form-control mb-2"
                                placeholder="e.g., 250"
                                value={landlordForm.asking_price}
                                onChange={(e) => setLandlordForm({ ...landlordForm, asking_price: e.target.value })}
                                required
                            />
                            <label htmlFor="landlord-email">Your Email for Notifications:</label>
                            <input
                                type="email"
                                id="landlord-email"
                                name="email"
                                className="form-control mb-2"
                                placeholder="your@email.com"
                                value={landlordForm.email}
                                onChange={(e) => setLandlordForm({ ...landlordForm, email: e.target.value })}
                                required
                            />
                            {landlordMessage && (
                                <div className={`alert ${landlordMessage.includes('Success') ? 'alert-success' : 'alert-danger'}`} role="alert">
                                    {landlordMessage}
                                </div>
                            )}
                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={isSubmitting.landlord}
                            >
                                {isSubmitting.landlord ? 'Submitting...' : 'Post and Get Notified'}
                            </button>
                        </form>
                    </div>
                    <div className="col-md-6 mb-4">
                        <h3 className="text-center mb-3">Farmer Express Interest</h3>
                        <form onSubmit={handleFarmerSubmit} className="calculator">
                            <label htmlFor="farmer-county">County:</label>
                            <select
                                id="farmer-county"
                                name="county"
                                className="form-control mb-2"
                                value={farmerForm.county}
                                onChange={(e) => setFarmerForm({ ...farmerForm, county: e.target.value })}
                                required
                            >
                                <option value="">--Select County--</option>
                                {countyOptions}
                            </select>
                            <label htmlFor="offered-price">Offered Price ($/acre):</label>
                            <input
                                type="number"
                                id="offered-price"
                                name="offered_price"
                                className="form-control mb-2"
                                placeholder="e.g., 250"
                                value={farmerForm.offered_price}
                                onChange={(e) => setFarmerForm({ ...farmerForm, offered_price: e.target.value })}
                                required
                            />
                            <label htmlFor="farmer-email">Your Email:</label>
                            <input
                                type="email"
                                id="farmer-email"
                                name="email"
                                className="form-control mb-2"
                                placeholder="your@email.com"
                                value={farmerForm.email}
                                onChange={(e) => setFarmerForm({ ...farmerForm, email: e.target.value })}
                                required
                            />
                            {farmerMessage && (
                                <div className={`alert ${farmerMessage.includes('Success') ? 'alert-success' : 'alert-danger'}`} role="alert">
                                    {farmerMessage}
                                </div>
                            )}
                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={isSubmitting.farmer}
                            >
                                {isSubmitting.farmer ? 'Submitting...' : 'Submit Interest'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NotificationSection;

