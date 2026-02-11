import { useState, useEffect } from 'react';
import { getCostSummary, getCostsByVehicle, getCostsByCategory } from '@/api/costs';
import type { CostSummaryResponse, VehicleCostSummary, PartCategory } from '@/types';

const CATEGORY_LABELS: Record<PartCategory, string> = {
  INTAKE: 'Intake',
  EXHAUST: 'Exhaust',
  WHEELS: 'Wheels',
  TIRES: 'Tires',
  SUSPENSION: 'Suspension',
  BRAKES: 'Brakes',
  FRONT_LIP: 'Front Lip',
  REAR_DIFFUSER: 'Rear Diffuser',
  SPOILER: 'Spoiler',
  DOWNPIPE: 'Downpipe',
  INTERCOOLER: 'Intercooler',
  TURBO: 'Turbo',
  ECU_TUNE: 'ECU Tune',
  INTERIOR: 'Interior',
  EXTERIOR: 'Exterior',
  LIGHTING: 'Lighting',
  AUDIO: 'Audio',
  OTHER: 'Other',
};

export function Costs() {
  const [summary, setSummary] = useState<CostSummaryResponse | null>(null);
  const [byVehicle, setByVehicle] = useState<Record<number, VehicleCostSummary>>({});
  const [byCategory, setByCategory] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryData, vehicleData, categoryData] = await Promise.all([
          getCostSummary(),
          getCostsByVehicle(),
          getCostsByCategory(),
        ]);
        setSummary(summaryData);
        setByVehicle(vehicleData);
        setByCategory(categoryData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load cost data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCost = (cost: number) =>
    '$' + cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '1.5rem' }}>Cost Summary</h1>

      <div className="card" style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h2 style={{ color: '#666', fontSize: '1rem', marginBottom: '0.5rem' }}>Total Invested</h2>
        <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0066cc' }}>
          {formatCost(summary?.totalCost || 0)}
        </p>
        <p style={{ color: '#888' }}>{summary?.totalParts || 0} parts across all vehicles</p>
      </div>

      <div className="grid grid-2">
        <div>
          <h2 style={{ marginBottom: '1rem' }}>By Vehicle</h2>
          {Object.keys(byVehicle).length === 0 ? (
            <div className="card">
              <p>No vehicles yet.</p>
            </div>
          ) : (
            Object.values(byVehicle).map((v) => (
              <div key={v.vehicleId} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>
                    <h3>{v.vehicleName}</h3>
                    <p style={{ color: '#888', fontSize: '0.875rem' }}>{v.partCount} parts</p>
                  </div>
                  <p style={{ fontWeight: 'bold', fontSize: '1.25rem' }}>{formatCost(v.totalCost)}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <div>
          <h2 style={{ marginBottom: '1rem' }}>By Category</h2>
          {Object.keys(byCategory).length === 0 ? (
            <div className="card">
              <p>No parts yet.</p>
            </div>
          ) : (
            <div className="card">
              {Object.entries(byCategory)
                .sort(([, a], [, b]) => b - a)
                .map(([category, cost]) => (
                  <div
                    key={category}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.5rem 0',
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <span>{CATEGORY_LABELS[category as PartCategory] || category}</span>
                    <span style={{ fontWeight: 'bold' }}>{formatCost(cost)}</span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
