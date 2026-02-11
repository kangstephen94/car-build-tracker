import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUserBuilds, deleteBuild } from '@/api/builds';
import { BuildCard } from '@/components/BuildCard';
import type { BuildPostResponse } from '@/types';

export function MyBuilds() {
  const [builds, setBuilds] = useState<BuildPostResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBuilds = async () => {
    try {
      const data = await getUserBuilds();
      setBuilds(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load builds');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuilds();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this build?')) return;
    try {
      await deleteBuild(id);
      setBuilds(builds.filter((b) => b.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete build');
    }
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container error">{error}</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>My Builds</h1>
        <Link to="/builds/new">
          <button className="primary">+ Create Build</button>
        </Link>
      </div>

      {builds.length === 0 ? (
        <div className="card">
          <p>You haven't created any builds yet. Share your first build with the community!</p>
          <Link to="/builds/new">
            <button className="primary" style={{ marginTop: '1rem' }}>Create Your First Build</button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-3">
          {builds.map((build) => (
            <BuildCard
              key={build.id}
              build={build}
              showActions
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
