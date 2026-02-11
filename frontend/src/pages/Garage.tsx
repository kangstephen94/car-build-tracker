import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getVehicles, deleteVehicle } from '@/api/vehicles';
import type { VehicleResponse } from '@/types';
import { AddVehicleModal } from '@/components/AddVehicleModal';

export function Garage() {
  const [vehicles, setVehicles] = useState<VehicleResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  const fetchVehicles = async () => {
    try {
      const data = await getVehicles();
      setVehicles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this vehicle?')) return;
    try {
      await deleteVehicle(id);
      setVehicles(vehicles.filter((v) => v.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete vehicle');
    }
  };

  const handleVehicleAdded = () => {
    setShowModal(false);
    fetchVehicles();
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>My Garage</h1>
        <button className="primary" onClick={() => setShowModal(true)}>
          + Add Vehicle
        </button>
      </div>

      {vehicles.length === 0 ? (
        <div className="card">
          <p>No vehicles yet. Add your first car to get started!</p>
        </div>
      ) : (
        <div className="grid grid-3">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="card">
              <h2>{vehicle.nickname || `${vehicle.year} ${vehicle.make} ${vehicle.model}`}</h2>
              {vehicle.nickname && (
                <p style={{ color: '#666' }}>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </p>
              )}
              {vehicle.trim && <p style={{ color: '#888', fontSize: '0.875rem' }}>{vehicle.trim}</p>}
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <Link to={`/vehicles/${vehicle.id}`}>
                  <button className="primary">View Parts</button>
                </Link>
                <button className="danger" onClick={() => handleDelete(vehicle.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <AddVehicleModal onClose={() => setShowModal(false)} onSuccess={handleVehicleAdded} />
      )}
    </div>
  );
}
