import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

const CropShareCalculator = () => {
    const [yieldBu, setYieldBu] = useState('');
    const [price, setPrice] = useState('');
    const [varCosts, setVarCosts] = useState('');
    const [fixedCosts, setFixedCosts] = useState('');
    const [cashRent, setCashRent] = useState('');
    const [acresShare, setAcresShare] = useState('');
    const [result, setResult] = useState('');
    const [showExport, setShowExport] = useState(false);
    const [shareData, setShareData] = useState(null);

    const calculateCropShare = () => {
        const yieldValue = parseFloat(yieldBu) || 0;
        const priceValue = parseFloat(price) || 0;
        const varCostsValue = parseFloat(varCosts) || 0;
        const fixedCostsValue = parseFloat(fixedCosts) || 0;
        const cashRentValue = parseFloat(cashRent) || 0;
        const acresValue = parseFloat(acresShare) || 1;

        if (yieldValue <= 0 || priceValue <= 0) {
            setResult('Please enter valid yield and price.');
            setShowExport(false);
            return;
        }

        const revenue = yieldValue * priceValue;
        const shareTenantNet = (revenue * 0.5) - varCostsValue;
        const shareLandlordNet = (revenue * 0.5) - fixedCostsValue;
        const leaseFarmerNet = revenue - varCostsValue - fixedCostsValue - cashRentValue;
        const leaseLandlordNet = cashRentValue;

        setResult(
            `50/50 Share (per acre): Tenant Net $${Math.round(shareTenantNet)}, Landlord Net $${Math.round(shareLandlordNet)}\n` +
            `Traditional Lease (per acre): Farmer Net $${Math.round(leaseFarmerNet)}, Landlord Net $${Math.round(leaseLandlordNet)}`
        );
        setShareData({
            yieldBu: yieldValue,
            price: priceValue,
            varCosts: varCostsValue,
            fixedCosts: fixedCostsValue,
            cashRent: cashRentValue,
            acresShare: acresValue,
            shareTenantNet: Math.round(shareTenantNet),
            shareLandlordNet: Math.round(shareLandlordNet),
            leaseFarmerNet: Math.round(leaseFarmerNet),
            leaseLandlordNet: Math.round(leaseLandlordNet)
        });
        setShowExport(true);
    };

    const exportPDF = () => {
        if (!shareData) return;
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text('FarmRent AI - Crop Share Comparison', 10, 10);
        doc.setFontSize(12);
        doc.text(`Yield: ${shareData.yieldBu} bu/acre`, 10, 20);
        doc.text(`Price: $${shareData.price}/bu`, 10, 30);
        doc.text(`Variable Costs: $${shareData.varCosts}/acre`, 10, 40);
        doc.text(`Fixed Costs: $${shareData.fixedCosts}/acre`, 10, 50);
        doc.text(`Cash Rent: $${shareData.cashRent}/acre`, 10, 60);
        doc.text(`50/50 Share Tenant Net: $${shareData.shareTenantNet}/acre`, 10, 70);
        doc.text(`50/50 Share Landlord Net: $${shareData.shareLandlordNet}/acre`, 10, 80);
        doc.text(`Traditional Lease Farmer Net: $${shareData.leaseFarmerNet}/acre`, 10, 90);
        doc.text(`Traditional Lease Landlord Net: $${shareData.leaseLandlordNet}/acre`, 10, 100);
        doc.save('crop_share_comparison.pdf');
    };

    const exportCSV = () => {
        if (!shareData) return;
        const csvContent = "data:text/csv;charset=utf-8,Yield (bu/acre),Price ($/bu),Variable Costs ($/acre),Fixed Costs ($/acre),Cash Rent ($/acre),50/50 Tenant Net ($/acre),50/50 Landlord Net ($/acre),Lease Farmer Net ($/acre),Lease Landlord Net ($/acre)\n" +
            `${shareData.yieldBu},${shareData.price},${shareData.varCosts},${shareData.fixedCosts},${shareData.cashRent},${shareData.shareTenantNet},${shareData.shareLandlordNet},${shareData.leaseFarmerNet},${shareData.leaseLandlordNet}`;
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "crop_share_comparison.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="crop-share" className="py-5 section tool-section">
            <div className="container">
                <h2 className="text-center mb-4">Compare 50/50 Crop Share vs Traditional Lease (Free Tool)</h2>
                <p className="tool-desc">
                    Input expected yield, commodity price, variable and fixed costs, and a cash rent value to see net returns for tenant and landlord under a 50/50 share (split revenue, tenant covers var costs, landlord fixed) vs cash lease (farmer pays rent, keeps revenue minus all costs). Export your results below after calculating.
                </p>
                <div className="calculator mx-auto">
                    <label htmlFor="yield">Expected Yield (bu/acre, e.g., corn):</label>
                    <input
                        type="number"
                        id="yield"
                        className="form-control mb-2"
                        placeholder="e.g., 200"
                        min="0"
                        value={yieldBu}
                        onChange={(e) => setYieldBu(e.target.value)}
                    />
                    <label htmlFor="price">Commodity Price ($/bu):</label>
                    <input
                        type="number"
                        id="price"
                        className="form-control mb-2"
                        placeholder="e.g., 4.5"
                        step="0.01"
                        min="0"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                    <label htmlFor="var-costs">Variable Costs ($/acre, tenant pays):</label>
                    <input
                        type="number"
                        id="var-costs"
                        className="form-control mb-2"
                        placeholder="e.g., 300"
                        min="0"
                        value={varCosts}
                        onChange={(e) => setVarCosts(e.target.value)}
                    />
                    <label htmlFor="fixed-costs">Fixed Costs ($/acre, landlord pays in share):</label>
                    <input
                        type="number"
                        id="fixed-costs"
                        className="form-control mb-2"
                        placeholder="e.g., 50"
                        min="0"
                        value={fixedCosts}
                        onChange={(e) => setFixedCosts(e.target.value)}
                    />
                    <label htmlFor="cash-rent">Traditional Cash Rent ($/acre):</label>
                    <input
                        type="number"
                        id="cash-rent"
                        className="form-control mb-2"
                        placeholder="e.g., 250"
                        min="0"
                        value={cashRent}
                        onChange={(e) => setCashRent(e.target.value)}
                    />
                    <label htmlFor="acres-share">Property Size (Acres):</label>
                    <input
                        type="number"
                        id="acres-share"
                        className="form-control mb-2"
                        placeholder="e.g., 100"
                        min="1"
                        value={acresShare}
                        onChange={(e) => setAcresShare(e.target.value)}
                    />
                    <button onClick={calculateCropShare} className="btn btn-primary w-100">
                        Compare Deals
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

export default CropShareCalculator;

