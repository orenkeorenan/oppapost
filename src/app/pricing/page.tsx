"use client"

import React, { useState } from 'react';

function Pricing() {
  // EMS example rates (USD/kg)
  const emsRates = [
    { country: 'USA', ratePerKg: 25 },
    { country: 'Japan', ratePerKg: 20 },
    { country: 'Australia', ratePerKg: 27 },
    { country: 'Germany', ratePerKg: 23 },
    { country: 'Indonesia', ratePerKg: 22 },
  ];

  // Air Cargo to Indonesia (Rp/kg)
  const airCargoRate = { express: 300000, regular: 260000 };

  // Jakarta local delivery fees (Rp)
  const localFees = [
    { city: 'Jakarta', fee: 25000 },
    { city: 'Bandung', fee: 45000 },
    { city: 'Surabaya', fee: 55000 },
    { city: 'Yogyakarta', fee: 50000 },
    { city: 'Denpasar', fee: 70000 },
    { city: 'Medan', fee: 90000 },
  ];

  // Consolidation plans (Rupiah)
  const warehousePlans = [
    { name: 'Blits', price: 600000, duration: '1 Month' },
    { name: 'Standard', price: 1700000, duration: '3 Months' },
    { name: 'Prime', price: 3000000, duration: '6 Months' },
  ];

  const handlingFeePerKg = 25000; // Rp / kg
  const volumetricDivisor = 5000; // standard

  // -------------------- No Consolidation --------------------
  const [noConCountry, setNoConCountry] = useState('');
  const [noConWeight, setNoConWeight] = useState('');
  const [width, setWidth] = useState('');
  const [length, setLength] = useState('');
  const [height, setHeight] = useState('');

  const [airCargoCity, setAirCargoCity] = useState(localFees[0].city);

  // Billable weight
  const volumetricWeight =
    width && length && height
      ? (Number(width) * Number(length) * Number(height)) / volumetricDivisor
      : 0;
  const billableWeight =
    noConWeight && volumetricWeight
      ? Math.max(Number(noConWeight), volumetricWeight)
      : 0;

  const selectedEMSRate = emsRates.find((r) => r.country === noConCountry)?.ratePerKg || 0;
  const emsTotalUSD = billableWeight ? (billableWeight * selectedEMSRate).toFixed(2) : null;

  const selectedLocalFee = localFees.find((c) => c.city === airCargoCity)?.fee || 0;
  const airCargoExpressTotal = billableWeight ? billableWeight * airCargoRate.express + selectedLocalFee : null;
  const airCargoRegularTotal = billableWeight ? billableWeight * airCargoRate.regular + selectedLocalFee : null;

  // -------------------- With Consolidation --------------------
  const [selectedPlan, setSelectedPlan] = useState(warehousePlans[0]);
  const [conWeight, setConWeight] = useState('');
  const [conWidth, setConWidth] = useState('');
  const [conLength, setConLength] = useState('');
  const [conHeight, setConHeight] = useState('');
  const [conMethod, setConMethod] = useState('EMS');
  const [conAirCity, setConAirCity] = useState(localFees[0].city);

  const conVolWeight =
    conWidth && conLength && conHeight
      ? (Number(conWidth) * Number(conLength) * Number(conHeight)) / volumetricDivisor
      : 0;
  const conBillableWeight =
    conWeight && conVolWeight ? Math.max(Number(conWeight), conVolWeight) : 0;

  const conEMSRate = emsRates.find((r) => r.country === noConCountry)?.ratePerKg || 0;
  const conEMSTotalUSD = conBillableWeight ? (conEMSRate * conBillableWeight).toFixed(2) : null;

  const conLocalFee = localFees.find((c) => c.city === conAirCity)?.fee || 0;
  const conAirExpressTotal = conBillableWeight ? conBillableWeight * airCargoRate.express + conLocalFee : null;
  const conAirRegularTotal = conBillableWeight ? conBillableWeight * airCargoRate.regular + conLocalFee : null;
  const conHandlingFee = conBillableWeight ? conBillableWeight * handlingFeePerKg : null;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: 'auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Oppapost Pricing</h1>

      {/* --------- No Consolidation --------- */}
      <section style={{ marginBottom: '3rem' }}>
        <h2>No Consolidation</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div>
            <label>Country</label><br/>
            <select value={noConCountry} onChange={(e) => setNoConCountry(e.target.value)}>
              <option value="">-- Select Country --</option>
              {emsRates.map((c) => (
                <option key={c.country} value={c.country}>{c.country}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Weight (kg)</label><br/>
            <input type="number" min="0" value={noConWeight} onChange={(e) => setNoConWeight(e.target.value)} />
          </div>

          <div>
            <label>Width (cm)</label><br/>
            <input type="number" min="0" value={width} onChange={(e) => setWidth(e.target.value)} />
          </div>

          <div>
            <label>Length (cm)</label><br/>
            <input type="number" min="0" value={length} onChange={(e) => setLength(e.target.value)} />
          </div>

          <div>
            <label>Height (cm)</label><br/>
            <input type="number" min="0" value={height} onChange={(e) => setHeight(e.target.value)} />
          </div>

          {noConCountry === 'Indonesia' && (
            <div>
              <label>Destination City</label><br/>
              <select value={airCargoCity} onChange={(e) => setAirCargoCity(e.target.value)}>
                {localFees.map((c) => (
                  <option key={c.city} value={c.city}>{c.city}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '6px' }}>
          <p>Volumetric Weight: {volumetricWeight.toFixed(2)} kg</p>
          <p>Billable Weight: {billableWeight.toFixed(2)} kg</p>
          {noConCountry && noConCountry !== 'Indonesia' && <p>EMS Total: ${emsTotalUSD} USD</p>}
          {noConCountry === 'Indonesia' && (
            <>
              <p>Air Cargo Express: Rp {airCargoExpressTotal?.toLocaleString()}</p>
              <p>Air Cargo Regular: Rp {airCargoRegularTotal?.toLocaleString()}</p>
            </>
          )}
        </div>
      </section>

      {/* --------- With Consolidation --------- */}
      <section>
        <h2>With Consolidation (Warehouse)</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {warehousePlans.map((plan) => (
            <div
              key={plan.name}
              style={{
                flex: '1 1 250px',
                border: plan.name === selectedPlan.name ? '2px solid #0055cc' : '1px solid #ddd',
                borderRadius: '8px',
                padding: '1rem',
                backgroundColor: '#fff',
              }}
              onClick={() => setSelectedPlan(plan)}
            >
              <h3>{plan.name}</h3>
              <p style={{ fontWeight: 'bold', color: '#0055cc' }}>Rp {plan.price.toLocaleString()} / {plan.duration}</p>
              <ul style={{ fontSize: '0.9rem', color: '#444' }}>
                <li>Consolidation included</li>
                <li>Warehouse storage</li>
                <li>Bubble wrap & safe packing</li>
                <li>Handling Fee: Rp {handlingFeePerKg.toLocaleString()} / kg</li>
                <li>Ship via EMS or Air Cargo Indonesia</li>
              </ul>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div>
            <label>Weight (kg)</label><br/>
            <input type="number" min="0" value={conWeight} onChange={(e) => setConWeight(e.target.value)} />
          </div>

          <div>
            <label>Width (cm)</label><br/>
            <input type="number" min="0" value={conWidth} onChange={(e) => setConWidth(e.target.value)} />
          </div>

          <div>
            <label>Length (cm)</label><br/>
            <input type="number" min="0" value={conLength} onChange={(e) => setConLength(e.target.value)} />
          </div>

          <div>
            <label>Height (cm)</label><br/>
            <input type="number" min="0" value={conHeight} onChange={(e) => setConHeight(e.target.value)} />
          </div>

          <div>
            <label>Shipping Method</label><br/>
            <select value={conMethod} onChange={(e) => setConMethod(e.target.value)}>
              <option value="EMS">EMS (USD)</option>
              <option value="AirCargo">Air Cargo Indonesia (Rp)</option>
            </select>
          </div>

          {conMethod === 'AirCargo' && (
            <div>
              <label>Destination City</label><br/>
              <select value={conAirCity} onChange={(e) => setConAirCity(e.target.value)}>
                {localFees.map((c) => (
                  <option key={c.city} value={c.city}>{c.city}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '6px' }}>
          <p>Volumetric Weight: {conVolWeight.toFixed(2)} kg</p>
          <p>Billable Weight: {conBillableWeight.toFixed(2)} kg</p>
          <p>Handling Fee: Rp {conHandlingFee?.toLocaleString()}</p>
          {conMethod === 'EMS' && <p>EMS Total: ${conEMSTotalUSD} USD</p>}
          {conMethod === 'AirCargo' && (
            <>
              <p>Air Cargo Express: Rp {conAirExpressTotal?.toLocaleString()}</p>
              <p>Air Cargo Regular: Rp {conAirRegularTotal?.toLocaleString()}</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Pricing;
