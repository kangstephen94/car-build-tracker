import { useState, useEffect, useCallback } from 'react';
import { getArchiveBuilds, getFeedBuilds } from '@/api/archive';
import { BuildCard } from '@/components/BuildCard';
import { TagFilter } from '@/components/TagFilter';
import { useAuth } from '@/context/AuthContext';
import type { BuildPostResponse } from '@/types';

type Tab = 'following' | 'explore';

export function Archive() {
  const { isLoggedIn } = useAuth();
  const [builds, setBuilds] = useState<BuildPostResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [tab, setTab] = useState<Tab>(isLoggedIn ? 'following' : 'explore');
  const [filterMake, setFilterMake] = useState<string | undefined>();
  const [filterModel, setFilterModel] = useState<string | undefined>();
  const [filterYear, setFilterYear] = useState<number | undefined>();

  const fetchBuilds = useCallback(async (pageNum: number) => {
    setLoading(true);
    setError('');
    try {
      const filters = { make: filterMake, model: filterModel, year: filterYear };
      const data = tab === 'following' && isLoggedIn
        ? await getFeedBuilds(pageNum, 12, filters)
        : await getArchiveBuilds(pageNum, 12, filters);
      setBuilds(data.content);
      setTotalPages(data.totalPages);
      setPage(data.number);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load builds');
    } finally {
      setLoading(false);
    }
  }, [tab, isLoggedIn, filterMake, filterModel, filterYear]);

  useEffect(() => {
    fetchBuilds(0);
  }, [fetchBuilds]);

  const handleFilterChange = (make?: string, model?: string, year?: number) => {
    setFilterMake(make);
    setFilterModel(model);
    setFilterYear(year);
  };

  const handleTabChange = (newTab: Tab) => {
    setTab(newTab);
    setPage(0);
  };

  return (
    <div className="container">
      <h1>Feed</h1>

      {isLoggedIn && (
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <button
            className={tab === 'following' ? 'primary' : 'secondary'}
            onClick={() => handleTabChange('following')}
          >
            Following
          </button>
          <button
            className={tab === 'explore' ? 'primary' : 'secondary'}
            onClick={() => handleTabChange('explore')}
          >
            Explore
          </button>
        </div>
      )}

      <TagFilter onFilterChange={handleFilterChange} />

      {loading && builds.length === 0 ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : builds.length === 0 ? (
        <div className="card">
          {tab === 'following' ? (
            <p>
              No builds in your feed yet. Follow users to see their builds here, or{' '}
              <button
                className="secondary"
                onClick={() => handleTabChange('explore')}
                style={{ display: 'inline', padding: '0.2rem 0.5rem', fontSize: '0.85rem' }}
              >
                explore all builds
              </button>
            </p>
          ) : (
            <p>No builds match your filters.</p>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-3">
            {builds.map((build) => (
              <BuildCard key={build.id} build={build} />
            ))}
          </div>

          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '2rem' }}>
              <button
                className="secondary"
                onClick={() => fetchBuilds(page - 1)}
                disabled={page === 0 || loading}
              >
                Previous
              </button>
              <span style={{ padding: '0.5rem 1rem', color: '#666' }}>
                Page {page + 1} of {totalPages}
              </span>
              <button
                className="secondary"
                onClick={() => fetchBuilds(page + 1)}
                disabled={page >= totalPages - 1 || loading}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
