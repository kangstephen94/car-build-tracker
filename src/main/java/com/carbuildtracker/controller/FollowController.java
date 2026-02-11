package com.carbuildtracker.controller;

import com.carbuildtracker.dto.FollowStatusResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.FollowService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class FollowController {

    private final FollowService followService;

    public FollowController(FollowService followService) {
        this.followService = followService;
    }

    @PostMapping("/{userId}/follow")
    public ResponseEntity<Void> follow(@PathVariable Long userId,
                                       @AuthenticationPrincipal User user) {
        followService.follow(user.getId(), userId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{userId}/follow")
    public ResponseEntity<Void> unfollow(@PathVariable Long userId,
                                         @AuthenticationPrincipal User user) {
        followService.unfollow(user.getId(), userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{userId}/follow/status")
    public ResponseEntity<FollowStatusResponse> getFollowStatus(@PathVariable Long userId,
                                                                 @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(followService.getFollowStatus(user.getId(), userId));
    }
}
