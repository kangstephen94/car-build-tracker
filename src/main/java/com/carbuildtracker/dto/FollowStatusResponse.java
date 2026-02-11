package com.carbuildtracker.dto;

public class FollowStatusResponse {

    private boolean following;
    private long followerCount;
    private long followingCount;

    public FollowStatusResponse(boolean following, long followerCount, long followingCount) {
        this.following = following;
        this.followerCount = followerCount;
        this.followingCount = followingCount;
    }

    // Getters
    public boolean isFollowing() {
        return following;
    }

    public long getFollowerCount() {
        return followerCount;
    }

    public long getFollowingCount() {
        return followingCount;
    }

    // Setters
    public void setFollowing(boolean following) {
        this.following = following;
    }

    public void setFollowerCount(long followerCount) {
        this.followerCount = followerCount;
    }

    public void setFollowingCount(long followingCount) {
        this.followingCount = followingCount;
    }
}
