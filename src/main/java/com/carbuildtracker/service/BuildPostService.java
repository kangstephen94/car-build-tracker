package com.carbuildtracker.service;

import com.carbuildtracker.dto.BuildImageResponse;
import com.carbuildtracker.dto.BuildPostRequest;
import com.carbuildtracker.dto.BuildPostResponse;
import com.carbuildtracker.entity.BuildImage;
import com.carbuildtracker.entity.BuildPost;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.entity.Vehicle;
import com.carbuildtracker.exception.ResourceNotFoundException;
import com.carbuildtracker.repository.BuildImageRepository;
import com.carbuildtracker.repository.BuildPostRepository;
import com.carbuildtracker.repository.UserFollowRepository;
import com.carbuildtracker.repository.VehicleRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.lang.Nullable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class BuildPostService {

    private final BuildPostRepository buildPostRepository;
    private final BuildImageRepository buildImageRepository;
    private final VehicleRepository vehicleRepository;
    private final UserFollowRepository userFollowRepository;
    private final S3Service s3Service;

    public BuildPostService(BuildPostRepository buildPostRepository,
                           BuildImageRepository buildImageRepository,
                           VehicleRepository vehicleRepository,
                           UserFollowRepository userFollowRepository,
                           @Nullable S3Service s3Service) {
        this.buildPostRepository = buildPostRepository;
        this.buildImageRepository = buildImageRepository;
        this.vehicleRepository = vehicleRepository;
        this.userFollowRepository = userFollowRepository;
        this.s3Service = s3Service;
    }

    // Public methods
    public Page<BuildPostResponse> getAllBuilds(Pageable pageable) {
        return buildPostRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(BuildPostResponse::fromEntity);
    }

    public Page<BuildPostResponse> getExploreBuilds(String make, String model, Integer year, Pageable pageable) {
        return buildPostRepository.findAllWithFilters(make, model, year, pageable)
                .map(BuildPostResponse::fromEntity);
    }

    public BuildPostResponse getBuildBySlug(String slug) {
        BuildPost buildPost = buildPostRepository.findBySlugWithImages(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Build not found with slug: " + slug));
        return BuildPostResponse.fromEntityWithImages(buildPost);
    }

    // Feed method
    public Page<BuildPostResponse> getFeed(Long userId, String make, String model, Integer year, Pageable pageable) {
        List<Long> followingIds = userFollowRepository.findFollowingIdsByFollowerId(userId);
        if (followingIds.isEmpty()) {
            return Page.empty(pageable);
        }
        return buildPostRepository.findByUserIdInWithFilters(followingIds, make, model, year, pageable)
                .map(BuildPostResponse::fromEntity);
    }

    // Filter dropdown methods
    public List<String> getDistinctMakes() {
        return buildPostRepository.findDistinctMakes();
    }

    public List<String> getDistinctModelsByMake(String make) {
        return buildPostRepository.findDistinctModelsByMake(make);
    }

    public List<Integer> getDistinctYearsByMakeAndModel(String make, String model) {
        return buildPostRepository.findDistinctYearsByMakeAndModel(make, model);
    }

    // Authenticated methods
    public List<BuildPostResponse> getUserBuilds(Long userId) {
        return buildPostRepository.findByUserId(userId).stream()
                .map(BuildPostResponse::fromEntity)
                .toList();
    }

    @Transactional
    public BuildPostResponse createBuild(BuildPostRequest request, User user) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(request.getVehicleId(), user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found or not owned by user"));

        BuildPost buildPost = new BuildPost();
        buildPost.setUser(user);
        buildPost.setVehicle(vehicle);
        buildPost.setTitle(request.getTitle());
        buildPost.setDescription(request.getDescription());

        BuildPost saved = buildPostRepository.save(buildPost);
        return BuildPostResponse.fromEntity(saved);
    }

    @Transactional
    public BuildPostResponse updateBuild(Long buildId, BuildPostRequest request, Long userId) {
        BuildPost buildPost = buildPostRepository.findByIdAndUserId(buildId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Build not found or not owned by user"));

        // If vehicle is being changed, verify ownership
        if (!buildPost.getVehicle().getId().equals(request.getVehicleId())) {
            Vehicle vehicle = vehicleRepository.findByIdAndUserId(request.getVehicleId(), userId)
                    .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found or not owned by user"));
            buildPost.setVehicle(vehicle);
        }

        buildPost.setTitle(request.getTitle());
        buildPost.setDescription(request.getDescription());

        BuildPost saved = buildPostRepository.save(buildPost);
        return BuildPostResponse.fromEntity(saved);
    }

    @Transactional
    public void deleteBuild(Long buildId, Long userId) {
        BuildPost buildPost = buildPostRepository.findByIdAndUserIdWithImages(buildId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Build not found or not owned by user"));

        // Delete all images from S3
        for (BuildImage image : buildPost.getImages()) {
            s3Service.deleteFile(image.getS3Key());
        }

        buildPostRepository.delete(buildPost);
    }

    // Image methods
    @Transactional
    public BuildImageResponse uploadImage(Long buildId, MultipartFile file, Long userId) throws IOException {
        BuildPost buildPost = buildPostRepository.findByIdAndUserId(buildId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Build not found or not owned by user"));

        S3Service.UploadResult uploadResult = s3Service.uploadFile(file, buildId);

        Integer maxOrder = buildImageRepository.findMaxDisplayOrderByBuildPostId(buildId);
        int nextOrder = (maxOrder != null ? maxOrder : -1) + 1;

        BuildImage image = new BuildImage();
        image.setBuildPost(buildPost);
        image.setS3Key(uploadResult.s3Key());
        image.setUrl(uploadResult.url());
        image.setDisplayOrder(nextOrder);

        BuildImage saved = buildImageRepository.save(image);
        return BuildImageResponse.fromEntity(saved);
    }

    @Transactional
    public void deleteImage(Long buildId, Long imageId, Long userId) {
        BuildPost buildPost = buildPostRepository.findByIdAndUserId(buildId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Build not found or not owned by user"));

        BuildImage image = buildImageRepository.findByIdAndBuildPostId(imageId, buildId)
                .orElseThrow(() -> new ResourceNotFoundException("Image not found"));

        s3Service.deleteFile(image.getS3Key());
        buildImageRepository.delete(image);
    }
}
