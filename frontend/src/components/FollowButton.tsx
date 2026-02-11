import { useState, useEffect } from 'react';
import { followUser, unfollowUser, getFollowStatus } from '@/api/follow';
import { useAuth } from '@/context/AuthContext';

interface FollowButtonProps {
  userId: number;
}

export function FollowButton({ userId }: FollowButtonProps) {
  const { isLoggedIn, currentUserId } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn || currentUserId === userId) {
      setLoading(false);
      return;
    }

    const fetchStatus = async () => {
      try {
        const status = await getFollowStatus(userId);
        setIsFollowing(status.following);
      } catch {
        // Ignore errors
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [isLoggedIn, currentUserId, userId]);

  if (!isLoggedIn || currentUserId === userId || loading) {
    return null;
  }

  const handleToggle = async () => {
    setLoading(true);
    try {
      if (isFollowing) {
        await unfollowUser(userId);
        setIsFollowing(false);
      } else {
        await followUser(userId);
        setIsFollowing(true);
      }
    } catch {
      // Ignore errors
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className={isFollowing ? 'secondary' : 'primary'}
      onClick={handleToggle}
      disabled={loading}
      style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
    >
      {isFollowing ? 'Following' : 'Follow'}
    </button>
  );
}
