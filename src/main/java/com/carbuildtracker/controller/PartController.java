package com.carbuildtracker.controller;

import com.carbuildtracker.dto.PartRequest;
import com.carbuildtracker.dto.PartResponse;
import com.carbuildtracker.dto.PartStatusUpdateRequest;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.PartService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicles/{vehicleId}/parts")
public class PartController {

    private final PartService partService;

    public PartController(PartService partService) {
        this.partService = partService;
    }

    @GetMapping
    public ResponseEntity<List<PartResponse>> getParts(
            @PathVariable Long vehicleId,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(partService.getPartsForVehicle(vehicleId, user.getId()));
    }

    @PostMapping
    public ResponseEntity<PartResponse> createPart(
            @PathVariable Long vehicleId,
            @Valid @RequestBody PartRequest request,
            @AuthenticationPrincipal User user) {
        PartResponse response = partService.createPart(vehicleId, request, user.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{partId}")
    public ResponseEntity<PartResponse> updatePart(
            @PathVariable Long vehicleId,
            @PathVariable Long partId,
            @Valid @RequestBody PartRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(partService.updatePart(vehicleId, partId, request, user.getId()));
    }

    @PatchMapping("/{partId}/status")
    public ResponseEntity<PartResponse> updatePartStatus(
            @PathVariable Long vehicleId,
            @PathVariable Long partId,
            @Valid @RequestBody PartStatusUpdateRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(partService.updatePartStatus(vehicleId, partId, request, user.getId()));
    }

    @DeleteMapping("/{partId}")
    public ResponseEntity<Void> deletePart(
            @PathVariable Long vehicleId,
            @PathVariable Long partId,
            @AuthenticationPrincipal User user) {
        partService.deletePart(vehicleId, partId, user.getId());
        return ResponseEntity.noContent().build();
    }
}
