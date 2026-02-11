package com.carbuildtracker.dto;

import com.carbuildtracker.entity.InstallationStatus;
import com.carbuildtracker.entity.Part;
import com.carbuildtracker.entity.PartCategory;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class PartResponse {

    private Long id;
    private Long vehicleId;
    private String name;
    private String brand;
    private String partNumber;
    private PartCategory category;
    private BigDecimal cost;
    private LocalDate purchaseDate;
    private InstallationStatus status;
    private LocalDate installationDate;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static PartResponse fromEntity(Part part) {
        PartResponse response = new PartResponse();
        response.setId(part.getId());
        response.setVehicleId(part.getVehicle().getId());
        response.setName(part.getName());
        response.setBrand(part.getBrand());
        response.setPartNumber(part.getPartNumber());
        response.setCategory(part.getCategory());
        response.setCost(part.getCost());
        response.setPurchaseDate(part.getPurchaseDate());
        response.setStatus(part.getStatus());
        response.setInstallationDate(part.getInstallationDate());
        response.setNotes(part.getNotes());
        response.setCreatedAt(part.getCreatedAt());
        response.setUpdatedAt(part.getUpdatedAt());
        return response;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public Long getVehicleId() {
        return vehicleId;
    }

    public String getName() {
        return name;
    }

    public String getBrand() {
        return brand;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public PartCategory getCategory() {
        return category;
    }

    public BigDecimal getCost() {
        return cost;
    }

    public LocalDate getPurchaseDate() {
        return purchaseDate;
    }

    public InstallationStatus getStatus() {
        return status;
    }

    public LocalDate getInstallationDate() {
        return installationDate;
    }

    public String getNotes() {
        return notes;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setVehicleId(Long vehicleId) {
        this.vehicleId = vehicleId;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setCategory(PartCategory category) {
        this.category = category;
    }

    public void setCost(BigDecimal cost) {
        this.cost = cost;
    }

    public void setPurchaseDate(LocalDate purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public void setStatus(InstallationStatus status) {
        this.status = status;
    }

    public void setInstallationDate(LocalDate installationDate) {
        this.installationDate = installationDate;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
