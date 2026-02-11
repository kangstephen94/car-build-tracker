import { useState, useRef } from 'react';
import type { BuildImageResponse } from '@/types';
import './ImageUpload.css';

interface ImageUploadProps {
  images: BuildImageResponse[];
  onUpload: (file: File) => Promise<void>;
  onDelete: (imageId: number) => Promise<void>;
  disabled?: boolean;
}

export function ImageUpload({ images, onUpload, onDelete, disabled = false }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      await onUpload(file);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async (imageId: number) => {
    if (!confirm('Are you sure you want to delete this image?')) return;

    setDeleting(imageId);
    try {
      await onDelete(imageId);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Delete failed');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="image-upload">
      <div className="image-upload-grid">
        {images.map((image) => (
          <div key={image.id} className="image-upload-item">
            <img src={image.url} alt="" />
            <button
              className="image-upload-delete"
              onClick={() => handleDelete(image.id)}
              disabled={deleting === image.id || disabled}
            >
              {deleting === image.id ? '...' : '×'}
            </button>
          </div>
        ))}
        <label className={`image-upload-add ${disabled || uploading ? 'disabled' : ''}`}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={disabled || uploading}
          />
          {uploading ? 'Uploading...' : '+ Add Image'}
        </label>
      </div>
    </div>
  );
}
