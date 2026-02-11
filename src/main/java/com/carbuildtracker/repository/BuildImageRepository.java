package com.carbuildtracker.repository;

import com.carbuildtracker.entity.BuildImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BuildImageRepository extends JpaRepository<BuildImage, Long> {

    List<BuildImage> findByBuildPostIdOrderByDisplayOrderAsc(Long buildPostId);

    Optional<BuildImage> findByIdAndBuildPostId(Long id, Long buildPostId);

    @Query("SELECT COALESCE(MAX(bi.displayOrder), -1) FROM BuildImage bi WHERE bi.buildPost.id = :buildPostId")
    Integer findMaxDisplayOrderByBuildPostId(Long buildPostId);
}
