package com.carbuildtracker.repository;

import com.carbuildtracker.entity.Part;
import com.carbuildtracker.entity.PartCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface PartRepository extends JpaRepository<Part, Long> {
    List<Part> findByVehicleId(Long vehicleId);
    Optional<Part> findByIdAndVehicleId(Long id, Long vehicleId);
    List<Part> findByVehicleIdAndCategory(Long vehicleId, PartCategory category);

    @Query("SELECT COALESCE(SUM(p.cost), 0) FROM Part p WHERE p.vehicle.user.id = :userId")
    BigDecimal getTotalCostByUserId(@Param("userId") Long userId);

    @Query("SELECT p.vehicle.id, COALESCE(SUM(p.cost), 0) FROM Part p WHERE p.vehicle.user.id = :userId GROUP BY p.vehicle.id")
    List<Object[]> getCostsByVehicleForUser(@Param("userId") Long userId);

    @Query("SELECT p.category, COALESCE(SUM(p.cost), 0) FROM Part p WHERE p.vehicle.user.id = :userId GROUP BY p.category")
    List<Object[]> getCostsByCategoryForUser(@Param("userId") Long userId);

    List<Part> findByVehicleUserId(Long userId);
}
