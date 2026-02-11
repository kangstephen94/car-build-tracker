package com.carbuildtracker.controller;

import com.carbuildtracker.dto.BuildPostResponse;
import com.carbuildtracker.service.BuildPostService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/archive")
public class ArchiveController {

    private final BuildPostService buildPostService;

    public ArchiveController(BuildPostService buildPostService) {
        this.buildPostService = buildPostService;
    }

    @GetMapping
    public ResponseEntity<Page<BuildPostResponse>> getAllBuilds(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false) String make,
            @RequestParam(required = false) String model,
            @RequestParam(required = false) Integer year) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(buildPostService.getExploreBuilds(make, model, year, pageable));
    }

    @GetMapping("/{slug}")
    public ResponseEntity<BuildPostResponse> getBuildBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(buildPostService.getBuildBySlug(slug));
    }

    @GetMapping("/filters/makes")
    public ResponseEntity<List<String>> getDistinctMakes() {
        return ResponseEntity.ok(buildPostService.getDistinctMakes());
    }

    @GetMapping("/filters/models")
    public ResponseEntity<List<String>> getDistinctModels(@RequestParam String make) {
        return ResponseEntity.ok(buildPostService.getDistinctModelsByMake(make));
    }

    @GetMapping("/filters/years")
    public ResponseEntity<List<Integer>> getDistinctYears(@RequestParam String make,
                                                          @RequestParam String model) {
        return ResponseEntity.ok(buildPostService.getDistinctYearsByMakeAndModel(make, model));
    }
}
