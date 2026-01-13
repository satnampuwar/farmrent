import React, { useState } from 'react';
import { countySPI } from '../data/countyData';
import { jsPDF } from 'jspdf';

const InsuranceCalculator = () => {
    const [county, setCounty] = useState('');
    const [crop, setCrop] = useState('corn');
    const [aphYield, setAphYield] = useState('');
    const [coverageLevel, setCoverageLevel] = useState('70');
    const [acres, setAcres] = useState('');
    const [year, setYear] = useState('2025');
    const [result, setResult] = useState('');
    const [showExport, setShowExport] = useState(false);
    const [insData, setInsData] = useState(null);

    const calculateInsurance = () => {
        const aphYieldValue = parseFloat(aphYield) || 0;
        const coverage = parseFloat(coverageLevel) / 100;
        const acresValue = parseFloat(acres) || 1;

        if (!county || aphYieldValue <= 0 || acresValue < 1) {
            setResult('Please select county and enter valid APH yield/acres.');
            setShowExport(false);
            return;
        }

        // Simplified premium formula (approx from farmdoc/USDA): baseRate (county risk) * projectedPrice * coverage - subsidy (55-67%)
        const projectedPrice = crop === 'corn' 
            ? (year === '2024' ? 4.79 : (year === '2025' ? 4.70 : 4.61))
            : (year === '2024' ? 10.64 : (year === '2025' ? 10.54 : 10.34)); // From farmdoc 2024/2025/2026 proj
        const baseRate = 0.1; // Avg county rate (0.05-0.15; use real data/API for prod)
        const subsidy = coverage <= 0.5 ? 0.67 : (coverage <= 0.75 ? 0.55 : 0.48); // Avg subsidy levels
        const totalPremium = baseRate * projectedPrice * coverage * aphYieldValue * acresValue;
        const farmerPremium = totalPremium * (1 - subsidy);

        setResult(`Estimated Farmer-Paid Premium: $${Math.round(farmerPremium)} total ($${Math.round(farmerPremium / acresValue)}/acre)`);
        setInsData({
            county,
            crop,
            aphYield: aphYieldValue,
            coverage: coverage * 100,
            acres: acresValue,
            year,
            farmerPremium: Math.round(farmerPremium)
        });
        setShowExport(true);
    };

    const exportPDF = () => {
        if (!insData) return;
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('FarmRent AI - Crop Insurance Estimate', 10, 10);
        doc.setFontSize(12);
        doc.text(`County: ${insData.county}`, 10, 20);
        doc.text(`Crop: ${insData.crop}`, 10, 30);
        doc.text(`APH Yield: ${insData.aphYield} bu/acre`, 10, 40);
        doc.text(`Coverage: ${insData.coverage}%`, 10, 50);
        doc.text(`Acres: ${insData.acres}`, 10, 60);
        doc.text(`Year: ${insData.year}`, 10, 70);
        doc.text(`Estimated Premium: $${insData.farmerPremium}`, 10, 80);
        doc.save('insurance_estimate.pdf');
    };

    const exportCSV = () => {
        if (!insData) return;
        const csvContent = "data:text/csv;charset=utf-8,County,Crop,APH Yield,Coverage (%),Acres,Year,Estimated Premium\n" +
            `${insData.county},${insData.crop},${insData.aphYield},${insData.coverage},${insData.acres},${insData.year},${insData.farmerPremium}`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "insurance_estimate.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const countyOptions = Object.keys(countySPI).sort().map(countyName => (
        <option key={countyName} value={countyName}>
            {countyName}
        </option>
    ));

    return (
        <section id="insurance" className="py-5 section tool-section">
            <div className="container">
                <h2 className="text-center mb-4">Crop Insurance Premium Calculator (Free Tool)</h2>
                <p className="tool-desc">
                    Estimate federal crop insurance premiums for corn or soybeans in Illinois counties. Input county, crop, your APH yield, coverage level, and acres for a farmer-paid premium estimate (after subsidy). Based on farmdoc/USDA data—consult an agent for official quotes. Export results below.
                </p>
                <div className="calculator mx-auto">
                    <label htmlFor="ins-county">County:</label>
                    <select
                        id="ins-county"
                        className="form-control mb-2"
                        value={county}
                        onChange={(e) => setCounty(e.target.value)}
                    >
                        <option value="">--Select County--</option>
                        {countyOptions}
                    </select>
                    <label htmlFor="crop">Crop:</label>
                    <select
                        id="crop"
                        className="form-control mb-2"
                        value={crop}
                        onChange={(e) => setCrop(e.target.value)}
                    >
                        <option value="corn">Corn</option>
                        <option value="soybean">Soybean</option>
                    </select>
                    <label htmlFor="aph-yield">APH Yield (bu/acre):</label>
                    <input
                        type="number"
                        id="aph-yield"
                        className="form-control mb-2"
                        placeholder="e.g., 200"
                        min="0"
                        value={aphYield}
                        onChange={(e) => setAphYield(e.target.value)}
                    />
                    <label htmlFor="coverage-level">Coverage Level (%):</label>
                    <select
                        id="coverage-level"
                        className="form-control mb-2"
                        value={coverageLevel}
                        onChange={(e) => setCoverageLevel(e.target.value)}
                    >
                        <option value="50">50%</option>
                        <option value="55">55%</option>
                        <option value="60">60%</option>
                        <option value="65">65%</option>
                        <option value="70">70%</option>
                        <option value="75">75%</option>
                        <option value="80">80%</option>
                        <option value="85">85%</option>
                    </select>
                    <label htmlFor="ins-acres">Property Size (Acres):</label>
                    <input
                        type="number"
                        id="ins-acres"
                        className="form-control mb-2"
                        placeholder="e.g., 100"
                        min="1"
                        value={acres}
                        onChange={(e) => setAcres(e.target.value)}
                    />
                    <label htmlFor="ins-year">Year:</label>
                    <select
                        id="ins-year"
                        className="form-control mb-2"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    >
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </select>
                    <button onClick={calculateInsurance} className="btn btn-primary w-100">
                        Secure Your Estimate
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

export default InsuranceCalculator;
