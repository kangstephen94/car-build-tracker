import { Link } from 'react-router-dom';
import type { BuildPostResponse } from '@/types';
import './BuildCard.css';

interface BuildCardProps {
  build: BuildPostResponse;
  showActions?: boolean;
  onDelete?: (id: number) => void;
}

export function BuildCard({ build, showActions = false, onDelete }: BuildCardProps) {
  const vehicleName = build.vehicle.nickname ||
    `${build.vehicle.year} ${build.vehicle.make} ${build.vehicle.model}`;

  const thumbnailUrl = build.images?.[0]?.url;

  return (
    <div className="build-card">
      <Link to={`/archive/${build.slug}`} className="build-card-link">
        <div className="build-card-image">
          {thumbnailUrl ? (
            <img src={thumbnailUrl} alt={build.title} />
          ) : (
            <div className="build-card-placeholder">No Image</div>
          )}
        </div>
        <div className="build-card-content">
          <h3>{build.title}</h3>
          <p className="build-card-vehicle">{vehicleName}</p>
          <div className="build-card-tags">
            <span className="build-card-tag">{build.vehicle.make}</span>
            <span className="build-card-tag">{build.vehicle.model}</span>
            <span className="build-card-tag">{build.vehicle.year}</span>
          </div>
          <p className="build-card-user">by {build.username}</p>
        </div>
      </Link>
      {showActions && onDelete && (
        <div className="build-card-actions">
          <Link to={`/builds/${build.id}/edit`}>
            <button className="secondary">Edit</button>
          </Link>
          <button className="danger" onClick={() => onDelete(build.id)}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
