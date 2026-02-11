import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getVehicles } from '@/api/vehicles';
import { createBuild, updateBuild, getUserBuilds, uploadBuildImage, deleteBuildImage } from '@/api/builds';
import { ImageUpload } from '@/components/ImageUpload';
import type { VehicleResponse, BuildPostResponse, BuildImageResponse } from '@/types';

export function CreateBuild() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);

  const [vehicles, setVehicles] = useState<VehicleResponse[]>([]);
  const [existingBuild, setExistingBuild] = useState<BuildPostResponse | null>(null);
  const [images, setImages] = useState<BuildImageResponse[]>([]);

  const [vehicleId, setVehicleId] = useState<number | ''>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const vehicleData = await getVehicles();
        setVehicles(vehicleData);

        if (isEditing && id) {
          const builds = await getUserBuilds();
          const build = builds.find((b) => b.id === Number(id));
          if (build) {
            setExistingBuild(build);
            setVehicleId(build.vehicle.id);
            setTitle(build.title);
            setDescription(build.description || '');
            setImages(build.images || []);
          } else {
            setError('Build not found');
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleId || !title.trim()) {
      setError('Please fill in all required fields');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const data = {
        vehicleId: vehicleId as number,
        title: title.trim(),
        description: description.trim() || undefined,
      };

      if (isEditing && id) {
        await updateBuild(Number(id), data);
        navigate('/builds');
      } else {
        const newBuild = await createBuild(data);
        navigate(`/builds/${newBuild.id}/edit`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save build');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!existingBuild) return;
    const image = await uploadBuildImage(existingBuild.id, file);
    setImages([...images, image]);
  };

  const handleImageDelete = async (imageId: number) => {
    if (!existingBuild) return;
    await deleteBuildImage(existingBuild.id, imageId);
    setImages(images.filter((img) => img.id !== imageId));
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>{isEditing ? 'Edit Build' : 'Create Build'}</h1>

      {vehicles.length === 0 ? (
        <div className="card">
          <p>You need to add a vehicle to your garage before creating a build.</p>
          <button className="primary" onClick={() => navigate('/garage')} style={{ marginTop: '1rem' }}>
            Go to Garage
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '600px' }}>
          {error && <p className="error" style={{ marginBottom: '1rem' }}>{error}</p>}

          <div className="form-group">
            <label htmlFor="vehicle">Vehicle *</label>
            <select
              id="vehicle"
              value={vehicleId}
              onChange={(e) => setVehicleId(Number(e.target.value))}
              required
              disabled={isEditing}
            >
              <option value="">Select a vehicle</option>
              {vehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.nickname || `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your build a name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell us about your build..."
              rows={4}
            />
          </div>

          {isEditing && existingBuild && (
            <div className="form-group">
              <label>Images</label>
              <ImageUpload
                images={images}
                onUpload={handleImageUpload}
                onDelete={handleImageDelete}
                disabled={saving}
              />
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
            <button type="submit" className="primary" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Build'}
            </button>
            <button type="button" className="secondary" onClick={() => navigate('/builds')}>
              Cancel
            </button>
          </div>

          {!isEditing && (
            <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.875rem' }}>
              You can add images after creating the build.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
