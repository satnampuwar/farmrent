import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

const ProfitLossCalculator = () => {
    const [revenue, setRevenue] = useState('');
    const [varCostsPl, setVarCostsPl] = useState('');
    const [fixedCostsPl, setFixedCostsPl] = useState('');
    const [rentPl, setRentPl] = useState('');
    const [acres, setAcres] = useState('');
    const [result, setResult] = useState('');
    const [showExport, setShowExport] = useState(false);
    const [plData, setPlData] = useState(null);

    const calculateProfitLoss = () => {
        const revenueValue = parseFloat(revenue) || 0;
        const varCostsValue = parseFloat(varCostsPl) || 0;
        const fixedCostsValue = parseFloat(fixedCostsPl) || 0;
        const rentValue = parseFloat(rentPl) || 0;
        const acresValue = parseFloat(acres) || 1;

        const totalCosts = varCostsValue + fixedCostsValue + rentValue;
        const netProfitPerAcre = revenueValue - totalCosts;
        const totalProfit = netProfitPerAcre * acresValue;

        setResult(
            `Net Profit Per Acre: $${Math.round(netProfitPerAcre)}\n` +
            `Total for ${acresValue} acres: $${Math.round(totalProfit)}`
        );
        setPlData({
            revenue: revenueValue,
            varCostsPl: varCostsValue,
            fixedCostsPl: fixedCostsValue,
            rentPl: rentValue,
            acres: acresValue,
            netProfitPerAcre: Math.round(netProfitPerAcre),
            totalProfit: Math.round(totalProfit)
        });
        setShowExport(true);
    };

    const exportPDF = () => {
        if (!plData) return;
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('FarmRent AI - Profit/Loss Calculation', 10, 10);
        doc.setFontSize(12);
        doc.text(`Revenue: $${plData.revenue}/acre`, 10, 20);
        doc.text(`Variable Costs: $${plData.varCostsPl}/acre`, 10, 30);
        doc.text(`Fixed Costs: $${plData.fixedCostsPl}/acre`, 10, 40);
        doc.text(`Rent Costs: $${plData.rentPl}/acre`, 10, 50);
        doc.text(`Acres: ${plData.acres}`, 10, 60);
        doc.text(`Net Profit Per Acre: $${plData.netProfitPerAcre}`, 10, 70);
        doc.text(`Total Profit: $${plData.totalProfit}`, 10, 80);
        doc.save('profit_loss.pdf');
    };

    const exportCSV = () => {
        if (!plData) return;
        const csvContent = "data:text/csv;charset=utf-8,Revenue ($/acre),Variable Costs ($/acre),Fixed Costs ($/acre),Rent Costs ($/acre),Acres,Net Profit Per Acre,Total Profit\n" +
            `${plData.revenue},${plData.varCostsPl},${plData.fixedCostsPl},${plData.rentPl},${plData.acres},${plData.netProfitPerAcre},${plData.totalProfit}`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "profit_loss.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="profit-loss" className="py-5 section tool-section">
            <div className="container">
                <h2 className="text-center mb-4">Farm Profit/Loss Calculator (Free Tool)</h2>
                <p className="tool-desc">
                    Enter revenue (e.g., yield * price), total costs (var + fixed + rent), and acres to compute net profit per acre and overall. Break down costs for more detail if needed. Export your results below after calculating.
                </p>
                <div className="calculator mx-auto">
                    <label htmlFor="revenue">Total Revenue ($/acre):</label>
                    <input
                        type="number"
                        id="revenue"
                        className="form-control mb-2"
                        placeholder="e.g., 900"
                        min="0"
                        value={revenue}
                        onChange={(e) => setRevenue(e.target.value)}
                    />
                    <label htmlFor="var-costs-pl">Variable Costs ($/acre):</label>
                    <input
                        type="number"
                        id="var-costs-pl"
                        className="form-control mb-2"
                        placeholder="e.g., 300"
                        min="0"
                        value={varCostsPl}
                        onChange={(e) => setVarCostsPl(e.target.value)}
                    />
                    <label htmlFor="fixed-costs-pl">Fixed Costs ($/acre):</label>
                    <input
                        type="number"
                        id="fixed-costs-pl"
                        className="form-control mb-2"
                        placeholder="e.g., 150"
                        min="0"
                        value={fixedCostsPl}
                        onChange={(e) => setFixedCostsPl(e.target.value)}
                    />
                    <label htmlFor="rent-pl">Rent or Lease Costs ($/acre):</label>
                    <input
                        type="number"
                        id="rent-pl"
                        className="form-control mb-2"
                        placeholder="e.g., 250"
                        min="0"
                        value={rentPl}
                        onChange={(e) => setRentPl(e.target.value)}
                    />
                    <label htmlFor="acres-pl">Property Size (Acres):</label>
                    <input
                        type="number"
                        id="acres-pl"
                        className="form-control mb-2"
                        placeholder="e.g., 100"
                        min="1"
                        value={acres}
                        onChange={(e) => setAcres(e.target.value)}
                    />
                    <button onClick={calculateProfitLoss} className="btn btn-primary w-100">
                        Calculate Profit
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

export default ProfitLossCalculator;

