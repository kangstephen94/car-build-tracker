package com.carbuildtracker.service;

import com.carbuildtracker.dto.FollowStatusResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.entity.UserFollow;
import com.carbuildtracker.exception.ResourceNotFoundException;
import com.carbuildtracker.repository.UserFollowRepository;
import com.carbuildtracker.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FollowService {

    private final UserFollowRepository userFollowRepository;
    private final UserRepository userRepository;

    public FollowService(UserFollowRepository userFollowRepository, UserRepository userRepository) {
        this.userFollowRepository = userFollowRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void follow(Long followerId, Long followingId) {
        if (followerId.equals(followingId)) {
            throw new RuntimeException("Cannot follow yourself");
        }

        User following = userRepository.findById(followingId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (userFollowRepository.existsByFollowerIdAndFollowingId(followerId, followingId)) {
            return; // idempotent
        }

        User follower = userRepository.findById(followerId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        UserFollow userFollow = new UserFollow();
        userFollow.setFollower(follower);
        userFollow.setFollowing(following);
        userFollowRepository.save(userFollow);
    }

    @Transactional
    public void unfollow(Long followerId, Long followingId) {
        userFollowRepository.deleteByFollowerIdAndFollowingId(followerId, followingId);
    }

    public boolean isFollowing(Long followerId, Long followingId) {
        return userFollowRepository.existsByFollowerIdAndFollowingId(followerId, followingId);
    }

    public FollowStatusResponse getFollowStatus(Long currentUserId, Long targetUserId) {
        boolean following = userFollowRepository.existsByFollowerIdAndFollowingId(currentUserId, targetUserId);
        long followerCount = userFollowRepository.countByFollowingId(targetUserId);
        long followingCount = userFollowRepository.countByFollowerId(targetUserId);
        return new FollowStatusResponse(following, followerCount, followingCount);
    }

    public List<Long> getFollowingIds(Long userId) {
        return userFollowRepository.findFollowingIdsByFollowerId(userId);
    }
}
