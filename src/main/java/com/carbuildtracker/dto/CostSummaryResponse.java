package com.carbuildtracker.dto;

import com.carbuildtracker.entity.PartCategory;

import java.math.BigDecimal;
import java.util.Map;

public class CostSummaryResponse {

    private BigDecimal totalCost;
    private int totalParts;
    private Map<Long, VehicleCostSummary> costsByVehicle;
    private Map<PartCategory, BigDecimal> costsByCategory;

    public static class VehicleCostSummary {
        private Long vehicleId;
        private String vehicleName;
        private BigDecimal totalCost;
        private int partCount;

        // Getters
        public Long getVehicleId() {
            return vehicleId;
        }

        public String getVehicleName() {
            return vehicleName;
        }

        public BigDecimal getTotalCost() {
            return totalCost;
        }

        public int getPartCount() {
            return partCount;
        }

        // Setters
        public void setVehicleId(Long vehicleId) {
            this.vehicleId = vehicleId;
        }

        public void setVehicleName(String vehicleName) {
            this.vehicleName = vehicleName;
        }

        public void setTotalCost(BigDecimal totalCost) {
            this.totalCost = totalCost;
        }

        public void setPartCount(int partCount) {
            this.partCount = partCount;
        }
    }

    // Getters
    public BigDecimal getTotalCost() {
        return totalCost;
    }

    public int getTotalParts() {
        return totalParts;
    }

    public Map<Long, VehicleCostSummary> getCostsByVehicle() {
        return costsByVehicle;
    }

    public Map<PartCategory, BigDecimal> getCostsByCategory() {
        return costsByCategory;
    }

    // Setters
    public void setTotalCost(BigDecimal totalCost) {
        this.totalCost = totalCost;
    }

    public void setTotalParts(int totalParts) {
        this.totalParts = totalParts;
    }

    public void setCostsByVehicle(Map<Long, VehicleCostSummary> costsByVehicle) {
        this.costsByVehicle = costsByVehicle;
    }

    public void setCostsByCategory(Map<PartCategory, BigDecimal> costsByCategory) {
        this.costsByCategory = costsByCategory;
    }
}
