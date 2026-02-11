package com.carbuildtracker.dto;

import com.carbuildtracker.entity.InstallationStatus;
import com.carbuildtracker.entity.PartCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PartRequest {

    @NotBlank(message = "Name is required")
    private String name;

    private String brand;

    private String partNumber;

    @NotNull(message = "Category is required")
    private PartCategory category;

    @PositiveOrZero(message = "Cost must be zero or positive")
    private BigDecimal cost;

    private LocalDate purchaseDate;

    private InstallationStatus status;

    private LocalDate installationDate;

    private String notes;

    // Getters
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

    // Setters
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
}
