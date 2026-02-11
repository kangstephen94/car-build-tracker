package com.carbuildtracker.dto;

import com.carbuildtracker.entity.BuildImage;

import java.time.LocalDateTime;

public class BuildImageResponse {

    private Long id;
    private String url;
    private Integer displayOrder;
    private LocalDateTime createdAt;

    public static BuildImageResponse fromEntity(BuildImage image) {
        BuildImageResponse response = new BuildImageResponse();
        response.setId(image.getId());
        response.setUrl(image.getUrl());
        response.setDisplayOrder(image.getDisplayOrder());
        response.setCreatedAt(image.getCreatedAt());
        return response;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
