import React, { useState } from 'react';
import { countySPI } from '../data/countyData';
import { jsPDF } from 'jspdf';

const RentEstimator = () => {
    const [county, setCounty] = useState('');
    const [spi, setSpi] = useState('');
    const [acres, setAcres] = useState('');
    const [year, setYear] = useState('2025');
    const [result, setResult] = useState('');
    const [showExport, setShowExport] = useState(false);
    const [rentData, setRentData] = useState(null);

    const handleCountyChange = (e) => {
        const selectedCounty = e.target.value;
        setCounty(selectedCounty);
        if (selectedCounty && countySPI[selectedCounty]) {
            setSpi(countySPI[selectedCounty].toString());
        }
    };

    const calculateRent = () => {
        const spiValue = parseFloat(spi);
        const acresValue = parseFloat(acres) || 100;

        if (isNaN(spiValue) || spiValue < 0 || spiValue > 147 || isNaN(acresValue) || acresValue < 1) {
            setResult('Please enter valid SPI (0-147) and acres (1+).');
            setShowExport(false);
            return;
        }

        let baseRent = 3.21 * spiValue - 156;
        let sizeFactor = 1;
        if (acresValue < 50) sizeFactor = 1.15;
        else if (acresValue < 200) sizeFactor = 1.05;
        else if (acresValue > 500) sizeFactor = 0.95;
        baseRent *= sizeFactor;
        if (year === '2024') baseRent *= 1.019; // Adjust up for 2024 average (~1.9% higher)
        else if (year === '2026') baseRent *= 0.981; // Projection: ~1.9% decline for 2026

        const estimatedRent = Math.round(baseRent);
        setResult(`Estimated Rent: $${estimatedRent} per acre – Time to thrive!`);
        setRentData({ spi: spiValue, acres: acresValue, year, estimatedRent });
        setShowExport(true);
    };

    const exportPDF = () => {
        if (!rentData) return;
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('FarmRent AI - Rent Estimate', 10, 10);
        doc.setFontSize(12);
        doc.text(`SPI: ${rentData.spi}`, 10, 20);
        doc.text(`Acres: ${rentData.acres}`, 10, 30);
        doc.text(`Year: ${rentData.year}`, 10, 40);
        doc.text(`Estimated Rent: $${rentData.estimatedRent} per acre`, 10, 50);
        doc.save('rent_estimate.pdf');
    };

    const exportCSV = () => {
        if (!rentData) return;
        const csvContent = "data:text/csv;charset=utf-8,SPI,Acres,Year,Estimated Rent\n" +
            `${rentData.spi},${rentData.acres},${rentData.year},${rentData.estimatedRent}`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "rent_estimate.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const countyOptions = Object.keys(countySPI).sort().map(countyName => (
        <option key={countyName} value={countyName}>
            {countyName} (SPI: {countySPI[countyName]})
        </option>
    ));

    return (
        <section id="demo" className="py-5 section tool-section">
            <div className="container">
                <h2 className="text-center mb-4">Plant a Seed: Try Our AI Rent Estimator (Free Tool)</h2>
                <p className="tool-desc">
                    Select a county to auto-fill average SPI, enter your property's SPI and size for a customized estimate, and choose the year for projections. This helps gauge fair cash rent based on soil quality and scale. Export your results below after calculating.
                </p>
                <div className="calculator mx-auto">
                    <label htmlFor="county">Pick Your County Patch:</label>
                    <select
                        id="county"
                        className="form-control mb-2"
                        value={county}
                        onChange={handleCountyChange}
                    >
                        <option value="">--Choose Your Soil--</option>
                        {countyOptions}
                    </select>
                    <label htmlFor="spi">Soil Productivity Index (SPI):</label>
                    <input
                        type="number"
                        id="spi"
                        className="form-control mb-2"
                        placeholder="e.g., 131"
                        min="0"
                        max="147"
                        value={spi}
                        onChange={(e) => setSpi(e.target.value)}
                    />
                    <label htmlFor="acres">Property Size (Acres):</label>
                    <input
                        type="number"
                        id="acres"
                        className="form-control mb-2"
                        placeholder="e.g., 100"
                        min="1"
                        value={acres}
                        onChange={(e) => setAcres(e.target.value)}
                    />
                    <label htmlFor="year">Year:</label>
                    <select
                        id="year"
                        className="form-control mb-2"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    >
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </select>
                    <button onClick={calculateRent} className="btn btn-primary w-100">
                        Harvest the Estimate
                    </button>
                    {result && <p className="result-text mt-3 text-center">{result}</p>}
                    <div className={`export-btns ${showExport ? 'show' : ''}`}>
                        <button onClick={exportPDF} className="btn btn-secondary">
                            Export as PDF
                        </button>
                        <button onClick={exportCSV} className="btn btn-secondary">
                            Export as CSV
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RentEstimator;

