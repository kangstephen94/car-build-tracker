package com.carbuildtracker.dto;

import com.carbuildtracker.entity.InstallationStatus;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class PartStatusUpdateRequest {

    @NotNull(message = "Status is required")
    private InstallationStatus status;

    private LocalDate installationDate;

    // Getters
    public InstallationStatus getStatus() {
        return status;
    }

    public LocalDate getInstallationDate() {
        return installationDate;
    }

    // Setters
    public void setStatus(InstallationStatus status) {
        this.status = status;
    }

    public void setInstallationDate(LocalDate installationDate) {
        this.installationDate = installationDate;
    }
}
