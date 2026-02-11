import { useState, type FormEvent } from 'react';
import { createPart } from '@/api/parts';
import type { PartCategory, InstallationStatus } from '@/types';
import './Modal.css';

const CATEGORIES: PartCategory[] = [
  'INTAKE', 'EXHAUST', 'WHEELS', 'TIRES', 'SUSPENSION', 'BRAKES',
  'FRONT_LIP', 'REAR_DIFFUSER', 'SPOILER', 'DOWNPIPE', 'INTERCOOLER',
  'TURBO', 'ECU_TUNE', 'INTERIOR', 'EXTERIOR', 'LIGHTING', 'AUDIO', 'OTHER',
];

interface Props {
  vehicleId: number;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddPartModal({ vehicleId, onClose, onSuccess }: Props) {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [partNumber, setPartNumber] = useState('');
  const [category, setCategory] = useState<PartCategory>('OTHER');
  const [cost, setCost] = useState('');
  const [status, setStatus] = useState<InstallationStatus>('OWNED');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await createPart(vehicleId, {
        name,
        brand: brand || undefined,
        partNumber: partNumber || undefined,
        category,
        cost: cost ? parseFloat(cost) : undefined,
        status,
        notes: notes || undefined,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add part');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Part</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Cold Air Intake, Coilovers"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="brand">Brand</label>
            <input
              id="brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g., Eventuri, KW, Akrapovic"
            />
          </div>
          <div className="form-group">
            <label htmlFor="partNumber">Part Number</label>
            <input
              id="partNumber"
              type="text"
              value={partNumber}
              onChange={(e) => setPartNumber(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as PartCategory)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="cost">Cost ($)</label>
            <input
              id="cost"
              type="number"
              step="0.01"
              min="0"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="0.00"
            />
          </div>
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as InstallationStatus)}
            >
              <option value="OWNED">Owned</option>
              <option value="INSTALLED">Installed</option>
              <option value="REMOVED">Removed</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="notes">Notes</label>
            <input
              id="notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          {error && <p className="error">{error}</p>}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button type="button" className="secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary" disabled={loading}>
              {loading ? 'Adding...' : 'Add Part'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
