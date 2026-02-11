package com.carbuildtracker.dto;

import com.carbuildtracker.entity.BuildPost;

import java.time.LocalDateTime;
import java.util.List;

public class BuildPostResponse {

    private Long id;
    private Long userId;
    private String slug;
    private String title;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private VehicleInfo vehicle;
    private String username;
    private List<BuildImageResponse> images;

    public static class VehicleInfo {
        private Long id;
        private String make;
        private String model;
        private Integer year;
        private String trim;
        private String nickname;

        // Getters and Setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getMake() {
            return make;
        }

        public void setMake(String make) {
            this.make = make;
        }

        public String getModel() {
            return model;
        }

        public void setModel(String model) {
            this.model = model;
        }

        public Integer getYear() {
            return year;
        }

        public void setYear(Integer year) {
            this.year = year;
        }

        public String getTrim() {
            return trim;
        }

        public void setTrim(String trim) {
            this.trim = trim;
        }

        public String getNickname() {
            return nickname;
        }

        public void setNickname(String nickname) {
            this.nickname = nickname;
        }
    }

    public static BuildPostResponse fromEntity(BuildPost buildPost) {
        BuildPostResponse response = new BuildPostResponse();
        response.setId(buildPost.getId());
        response.setUserId(buildPost.getUser().getId());
        response.setSlug(buildPost.getSlug());
        response.setTitle(buildPost.getTitle());
        response.setDescription(buildPost.getDescription());
        response.setCreatedAt(buildPost.getCreatedAt());
        response.setUpdatedAt(buildPost.getUpdatedAt());
        response.setUsername(buildPost.getUser().getUsername());

        VehicleInfo vehicleInfo = new VehicleInfo();
        vehicleInfo.setId(buildPost.getVehicle().getId());
        vehicleInfo.setMake(buildPost.getVehicle().getMake());
        vehicleInfo.setModel(buildPost.getVehicle().getModel());
        vehicleInfo.setYear(buildPost.getVehicle().getYear());
        vehicleInfo.setTrim(buildPost.getVehicle().getTrim());
        vehicleInfo.setNickname(buildPost.getVehicle().getNickname());
        response.setVehicle(vehicleInfo);

        return response;
    }

    public static BuildPostResponse fromEntityWithImages(BuildPost buildPost) {
        BuildPostResponse response = fromEntity(buildPost);
        response.setImages(
            buildPost.getImages().stream()
                .map(BuildImageResponse::fromEntity)
                .toList()
        );
        return response;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public VehicleInfo getVehicle() {
        return vehicle;
    }

    public void setVehicle(VehicleInfo vehicle) {
        this.vehicle = vehicle;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public List<BuildImageResponse> getImages() {
        return images;
    }

    public void setImages(List<BuildImageResponse> images) {
        this.images = images;
    }
}
