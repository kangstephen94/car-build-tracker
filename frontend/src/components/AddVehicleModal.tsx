import { useState, type FormEvent } from 'react';
import { createVehicle } from '@/api/vehicles';
import './Modal.css';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export function AddVehicleModal({ onClose, onSuccess }: Props) {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [trim, setTrim] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await createVehicle({
        make,
        model,
        year,
        trim: trim || undefined,
        nickname: nickname || undefined,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create vehicle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Vehicle</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="make">Make *</label>
            <input
              id="make"
              type="text"
              value={make}
              onChange={(e) => setMake(e.target.value)}
              placeholder="e.g., BMW, Toyota, Ford"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="model">Model *</label>
            <input
              id="model"
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g., M3, Supra, Mustang"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="year">Year *</label>
            <input
              id="year"
              type="number"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              min={1900}
              max={2100}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="trim">Trim</label>
            <input
              id="trim"
              type="text"
              value={trim}
              onChange={(e) => setTrim(e.target.value)}
              placeholder="e.g., Competition, GT, Premium"
            />
          </div>
          <div className="form-group">
            <label htmlFor="nickname">Nickname</label>
            <input
              id="nickname"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g., Daily, Track Car, Project"
            />
          </div>
          {error && <p className="error">{error}</p>}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button type="button" className="secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Vehicle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
