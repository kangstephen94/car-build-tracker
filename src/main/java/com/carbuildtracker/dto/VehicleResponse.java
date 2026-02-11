package com.carbuildtracker.dto;

import com.carbuildtracker.entity.Vehicle;

import java.time.LocalDateTime;
import java.util.List;

public class VehicleResponse {

    private Long id;
    private String make;
    private String model;
    private Integer year;
    private String trim;
    private String nickname;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<PartResponse> parts;

    public static VehicleResponse fromEntity(Vehicle vehicle) {
        VehicleResponse response = new VehicleResponse();
        response.setId(vehicle.getId());
        response.setMake(vehicle.getMake());
        response.setModel(vehicle.getModel());
        response.setYear(vehicle.getYear());
        response.setTrim(vehicle.getTrim());
        response.setNickname(vehicle.getNickname());
        response.setCreatedAt(vehicle.getCreatedAt());
        response.setUpdatedAt(vehicle.getUpdatedAt());
        return response;
    }

    public static VehicleResponse fromEntityWithParts(Vehicle vehicle) {
        VehicleResponse response = fromEntity(vehicle);
        response.setParts(vehicle.getParts().stream()
                .map(PartResponse::fromEntity)
                .toList());
        return response;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getMake() {
        return make;
    }

    public String getModel() {
        return model;
    }

    public Integer getYear() {
        return year;
    }

    public String getTrim() {
        return trim;
    }

    public String getNickname() {
        return nickname;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public List<PartResponse> getParts() {
        return parts;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setMake(String make) {
        this.make = make;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public void setTrim(String trim) {
        this.trim = trim;
    }

    public void setNickname(String nickname) {
        this.nickname = nickname;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public void setParts(List<PartResponse> parts) {
        this.parts = parts;
    }
}
