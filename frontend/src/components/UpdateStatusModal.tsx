import { useState, type FormEvent } from 'react';
import { updatePartStatus } from '@/api/parts';
import type { PartResponse, InstallationStatus } from '@/types';
import './Modal.css';

interface Props {
  vehicleId: number;
  part: PartResponse;
  onClose: () => void;
  onSuccess: () => void;
}

export function UpdateStatusModal({ vehicleId, part, onClose, onSuccess }: Props) {
  const [status, setStatus] = useState<InstallationStatus>(part.status);
  const [installationDate, setInstallationDate] = useState(part.installationDate || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await updatePartStatus(vehicleId, part.id, {
        status,
        installationDate: installationDate || undefined,
      });
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Update Status: {part.name}</h2>
        <form onSubmit={handleSubmit}>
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
            <label htmlFor="installationDate">Installation Date</label>
            <input
              id="installationDate"
              type="date"
              value={installationDate}
              onChange={(e) => setInstallationDate(e.target.value)}
            />
          </div>
          {error && <p className="error">{error}</p>}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button type="button" className="secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary" disabled={loading}>
              {loading ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
