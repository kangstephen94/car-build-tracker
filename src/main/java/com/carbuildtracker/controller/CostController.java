package com.carbuildtracker.controller;

import com.carbuildtracker.dto.CostSummaryResponse;
import com.carbuildtracker.dto.CostSummaryResponse.VehicleCostSummary;
import com.carbuildtracker.entity.PartCategory;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.CostService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.Map;

@RestController
@RequestMapping("/api/costs")
public class CostController {

    private final CostService costService;

    public CostController(CostService costService) {
        this.costService = costService;
    }

    @GetMapping("/summary")
    public ResponseEntity<CostSummaryResponse> getTotalCostSummary(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(costService.getTotalCostSummary(user.getId()));
    }

    @GetMapping("/by-vehicle")
    public ResponseEntity<Map<Long, VehicleCostSummary>> getCostsByVehicle(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(costService.getCostsByVehicle(user.getId()));
    }

    @GetMapping("/by-category")
    public ResponseEntity<Map<PartCategory, BigDecimal>> getCostsByCategory(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(costService.getCostsByCategory(user.getId()));
    }
}
