package com.carbuildtracker.repository;

import com.carbuildtracker.entity.BuildPost;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BuildPostRepository extends JpaRepository<BuildPost, Long> {

    Optional<BuildPost> findBySlug(String slug);

    List<BuildPost> findByUserId(Long userId);

    Optional<BuildPost> findByIdAndUserId(Long id, Long userId);

    Page<BuildPost> findAllByOrderByCreatedAtDesc(Pageable pageable);

    @Query("SELECT bp FROM BuildPost bp LEFT JOIN FETCH bp.images WHERE bp.slug = :slug")
    Optional<BuildPost> findBySlugWithImages(String slug);

    @Query("SELECT bp FROM BuildPost bp LEFT JOIN FETCH bp.images WHERE bp.id = :id AND bp.user.id = :userId")
    Optional<BuildPost> findByIdAndUserIdWithImages(Long id, Long userId);

    // Feed query: builds from followed users
    @Query(value = "SELECT bp FROM BuildPost bp WHERE bp.user.id IN :userIds ORDER BY bp.createdAt DESC",
           countQuery = "SELECT COUNT(bp) FROM BuildPost bp WHERE bp.user.id IN :userIds")
    Page<BuildPost> findByUserIdInOrderByCreatedAtDesc(@Param("userIds") List<Long> userIds, Pageable pageable);

    // Explore with optional filters
    @Query(value = "SELECT bp FROM BuildPost bp WHERE " +
           "(:make IS NULL OR bp.vehicle.make = :make) AND " +
           "(:model IS NULL OR bp.vehicle.model = :model) AND " +
           "(:year IS NULL OR bp.vehicle.year = :year) " +
           "ORDER BY bp.createdAt DESC",
           countQuery = "SELECT COUNT(bp) FROM BuildPost bp WHERE " +
           "(:make IS NULL OR bp.vehicle.make = :make) AND " +
           "(:model IS NULL OR bp.vehicle.model = :model) AND " +
           "(:year IS NULL OR bp.vehicle.year = :year)")
    Page<BuildPost> findAllWithFilters(@Param("make") String make,
                                       @Param("model") String model,
                                       @Param("year") Integer year,
                                       Pageable pageable);

    // Feed + filters
    @Query(value = "SELECT bp FROM BuildPost bp WHERE bp.user.id IN :userIds AND " +
           "(:make IS NULL OR bp.vehicle.make = :make) AND " +
           "(:model IS NULL OR bp.vehicle.model = :model) AND " +
           "(:year IS NULL OR bp.vehicle.year = :year) " +
           "ORDER BY bp.createdAt DESC",
           countQuery = "SELECT COUNT(bp) FROM BuildPost bp WHERE bp.user.id IN :userIds AND " +
           "(:make IS NULL OR bp.vehicle.make = :make) AND " +
           "(:model IS NULL OR bp.vehicle.model = :model) AND " +
           "(:year IS NULL OR bp.vehicle.year = :year)")
    Page<BuildPost> findByUserIdInWithFilters(@Param("userIds") List<Long> userIds,
                                              @Param("make") String make,
                                              @Param("model") String model,
                                              @Param("year") Integer year,
                                              Pageable pageable);

    // Filter dropdown queries
    @Query("SELECT DISTINCT bp.vehicle.make FROM BuildPost bp ORDER BY bp.vehicle.make")
    List<String> findDistinctMakes();

    @Query("SELECT DISTINCT bp.vehicle.model FROM BuildPost bp WHERE bp.vehicle.make = :make ORDER BY bp.vehicle.model")
    List<String> findDistinctModelsByMake(@Param("make") String make);

    @Query("SELECT DISTINCT bp.vehicle.year FROM BuildPost bp WHERE bp.vehicle.make = :make AND bp.vehicle.model = :model ORDER BY bp.vehicle.year DESC")
    List<Integer> findDistinctYearsByMakeAndModel(@Param("make") String make, @Param("model") String model);
}
