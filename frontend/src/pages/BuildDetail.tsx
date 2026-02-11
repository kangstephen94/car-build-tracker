import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBuildBySlug } from '@/api/archive';
import { FollowButton } from '@/components/FollowButton';
import type { BuildPostResponse } from '@/types';
import './BuildDetail.css';

export function BuildDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [build, setBuild] = useState<BuildPostResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (!slug) return;

    const fetchBuild = async () => {
      try {
        const data = await getBuildBySlug(slug);
        setBuild(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load build');
      } finally {
        setLoading(false);
      }
    };

    fetchBuild();
  }, [slug]);

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (error || !build) {
    return (
      <div className="container">
        <div className="card">
          <p className="error">{error || 'Build not found'}</p>
          <Link to="/archive">
            <button className="secondary">Back to Archive</button>
          </Link>
        </div>
      </div>
    );
  }

  const vehicleName = build.vehicle.nickname ||
    `${build.vehicle.year} ${build.vehicle.make} ${build.vehicle.model}`;

  const images = build.images || [];

  return (
    <div className="container">
      <Link to="/archive" style={{ color: '#666', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
        &larr; Back to Archive
      </Link>

      <div className="build-detail">
        <div className="build-detail-gallery">
          {images.length > 0 ? (
            <>
              <div className="build-detail-main-image">
                <img src={images[selectedImage]?.url} alt={build.title} />
              </div>
              {images.length > 1 && (
                <div className="build-detail-thumbnails">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      className={`build-detail-thumbnail ${index === selectedImage ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={image.url} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="build-detail-no-image">No images</div>
          )}
        </div>

        <div className="build-detail-info">
          <h1>{build.title}</h1>
          <p className="build-detail-vehicle">{vehicleName}</p>
          {build.vehicle.trim && (
            <p className="build-detail-trim">{build.vehicle.trim}</p>
          )}
          <div className="build-detail-user" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>by {build.username}</span>
            <FollowButton userId={build.userId} />
          </div>

          {build.description && (
            <div className="build-detail-description">
              <h3>Description</h3>
              <p>{build.description}</p>
            </div>
          )}

          <p className="build-detail-date">
            Posted on {new Date(build.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
}
