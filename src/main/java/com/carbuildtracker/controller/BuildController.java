package com.carbuildtracker.controller;

import com.carbuildtracker.dto.BuildImageResponse;
import com.carbuildtracker.dto.BuildPostRequest;
import com.carbuildtracker.dto.BuildPostResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.BuildPostService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/builds")
public class BuildController {

    private final BuildPostService buildPostService;

    public BuildController(BuildPostService buildPostService) {
        this.buildPostService = buildPostService;
    }

    @GetMapping
    public ResponseEntity<List<BuildPostResponse>> getUserBuilds(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(buildPostService.getUserBuilds(user.getId()));
    }

    @PostMapping
    public ResponseEntity<BuildPostResponse> createBuild(
            @Valid @RequestBody BuildPostRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(buildPostService.createBuild(request, user));
    }

    @PutMapping("/{id}")
    public ResponseEntity<BuildPostResponse> updateBuild(
            @PathVariable Long id,
            @Valid @RequestBody BuildPostRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(buildPostService.updateBuild(id, request, user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBuild(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        buildPostService.deleteBuild(id, user.getId());
        return ResponseEntity.noContent().build();
    }

    // Image endpoints
    @PostMapping("/{buildId}/images")
    public ResponseEntity<BuildImageResponse> uploadImage(
            @PathVariable Long buildId,
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal User user) throws IOException {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(buildPostService.uploadImage(buildId, file, user.getId()));
    }

    @DeleteMapping("/{buildId}/images/{imageId}")
    public ResponseEntity<Void> deleteImage(
            @PathVariable Long buildId,
            @PathVariable Long imageId,
            @AuthenticationPrincipal User user) {
        buildPostService.deleteImage(buildId, imageId, user.getId());
        return ResponseEntity.noContent().build();
    }
}
