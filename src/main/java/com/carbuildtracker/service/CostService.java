package com.carbuildtracker.service;

import com.carbuildtracker.dto.CostSummaryResponse;
import com.carbuildtracker.dto.CostSummaryResponse.VehicleCostSummary;
import com.carbuildtracker.entity.Part;
import com.carbuildtracker.entity.PartCategory;
import com.carbuildtracker.entity.Vehicle;
import com.carbuildtracker.repository.PartRepository;
import com.carbuildtracker.repository.VehicleRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class CostService {

    private final PartRepository partRepository;
    private final VehicleRepository vehicleRepository;

    public CostService(PartRepository partRepository, VehicleRepository vehicleRepository) {
        this.partRepository = partRepository;
        this.vehicleRepository = vehicleRepository;
    }

    public CostSummaryResponse getTotalCostSummary(Long userId) {
        CostSummaryResponse response = new CostSummaryResponse();

        BigDecimal totalCost = partRepository.getTotalCostByUserId(userId);
        response.setTotalCost(totalCost != null ? totalCost : BigDecimal.ZERO);

        List<Part> allParts = partRepository.findByVehicleUserId(userId);
        response.setTotalParts(allParts.size());

        return response;
    }

    public Map<Long, VehicleCostSummary> getCostsByVehicle(Long userId) {
        Map<Long, VehicleCostSummary> costsByVehicle = new HashMap<>();

        List<Vehicle> vehicles = vehicleRepository.findByUserId(userId);
        for (Vehicle vehicle : vehicles) {
            VehicleCostSummary summary = new VehicleCostSummary();
            summary.setVehicleId(vehicle.getId());

            String vehicleName = vehicle.getNickname() != null
                    ? vehicle.getNickname()
                    : vehicle.getYear() + " " + vehicle.getMake() + " " + vehicle.getModel();
            summary.setVehicleName(vehicleName);

            List<Part> parts = partRepository.findByVehicleId(vehicle.getId());
            summary.setPartCount(parts.size());

            BigDecimal vehicleTotalCost = parts.stream()
                    .map(Part::getCost)
                    .filter(cost -> cost != null)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);
            summary.setTotalCost(vehicleTotalCost);

            costsByVehicle.put(vehicle.getId(), summary);
        }

        return costsByVehicle;
    }

    public Map<PartCategory, BigDecimal> getCostsByCategory(Long userId) {
        Map<PartCategory, BigDecimal> costsByCategory = new HashMap<>();

        List<Object[]> results = partRepository.getCostsByCategoryForUser(userId);
        for (Object[] result : results) {
            PartCategory category = (PartCategory) result[0];
            BigDecimal cost = (BigDecimal) result[1];
            costsByCategory.put(category, cost != null ? cost : BigDecimal.ZERO);
        }

        return costsByCategory;
    }
}
