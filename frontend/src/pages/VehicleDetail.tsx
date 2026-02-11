import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVehicle } from '@/api/vehicles';
import { deletePart } from '@/api/parts';
import type { VehicleResponse, PartResponse, PartCategory } from '@/types';
import { AddPartModal } from '@/components/AddPartModal';
import { UpdateStatusModal } from '@/components/UpdateStatusModal';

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

export function VehicleDetail() {
  const { id } = useParams<{ id: string }>();
  const [vehicle, setVehicle] = useState<VehicleResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [statusPart, setStatusPart] = useState<PartResponse | null>(null);

  const fetchVehicle = async () => {
    if (!id) return;
    try {
      const data = await getVehicle(parseInt(id));
      setVehicle(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vehicle');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicle();
  }, [id]);

  const handleDeletePart = async (partId: number) => {
    if (!vehicle || !confirm('Delete this part?')) return;
    try {
      await deletePart(vehicle.id, partId);
      fetchVehicle();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete part');
    }
  };

  const totalCost = vehicle?.parts?.reduce((sum, part) => sum + (part.cost || 0), 0) || 0;

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!vehicle) return <div className="container">Vehicle not found</div>;

  return (
    <div className="container">
      <Link to="/garage" style={{ display: 'inline-block', marginBottom: '1rem' }}>
        &larr; Back to Garage
      </Link>

      <div className="card">
        <h1>{vehicle.nickname || `${vehicle.year} ${vehicle.make} ${vehicle.model}`}</h1>
        {vehicle.nickname && (
          <p style={{ color: '#666' }}>
            {vehicle.year} {vehicle.make} {vehicle.model}
          </p>
        )}
        {vehicle.trim && <p style={{ color: '#888' }}>{vehicle.trim}</p>}
        <p style={{ marginTop: '0.5rem', fontWeight: 'bold' }}>
          Total invested: ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0' }}>
        <h2>Parts ({vehicle.parts?.length || 0})</h2>
        <button className="primary" onClick={() => setShowAddModal(true)}>
          + Add Part
        </button>
      </div>

      {!vehicle.parts?.length ? (
        <div className="card">
          <p>No parts added yet.</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {vehicle.parts.map((part) => (
            <div key={part.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3>{part.name}</h3>
                  {part.brand && <p style={{ color: '#666' }}>{part.brand}</p>}
                </div>
                <span
                  style={{
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    backgroundColor:
                      part.status === 'INSTALLED' ? '#28a745' : part.status === 'OWNED' ? '#ffc107' : '#6c757d',
                    color: part.status === 'OWNED' ? '#333' : 'white',
                  }}
                >
                  {part.status}
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#888' }}>{CATEGORY_LABELS[part.category]}</p>
              {part.cost && (
                <p style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>
                  ${part.cost.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              )}
              {part.notes && <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: '#666' }}>{part.notes}</p>}
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <button className="secondary" onClick={() => setStatusPart(part)}>
                  Update Status
                </button>
                <button className="danger" onClick={() => handleDeletePart(part.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <AddPartModal
          vehicleId={vehicle.id}
          onClose={() => setShowAddModal(false)}
          onSuccess={() => {
            setShowAddModal(false);
            fetchVehicle();
          }}
        />
      )}

      {statusPart && (
        <UpdateStatusModal
          vehicleId={vehicle.id}
          part={statusPart}
          onClose={() => setStatusPart(null)}
          onSuccess={() => {
            setStatusPart(null);
            fetchVehicle();
          }}
        />
      )}
    </div>
  );
}
