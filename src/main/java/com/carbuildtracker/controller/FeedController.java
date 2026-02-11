package com.carbuildtracker.controller;

import com.carbuildtracker.dto.BuildPostResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.BuildPostService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/feed")
public class FeedController {

    private final BuildPostService buildPostService;

    public FeedController(BuildPostService buildPostService) {
        this.buildPostService = buildPostService;
    }

    @GetMapping
    public ResponseEntity<Page<BuildPostResponse>> getFeed(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) String make,
            @RequestParam(required = false) String model,
            @RequestParam(required = false) Integer year) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(buildPostService.getFeed(user.getId(), make, model, year, pageable));
    }
}
