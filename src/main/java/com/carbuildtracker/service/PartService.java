package com.carbuildtracker.service;

import com.carbuildtracker.dto.PartRequest;
import com.carbuildtracker.dto.PartResponse;
import com.carbuildtracker.dto.PartStatusUpdateRequest;
import com.carbuildtracker.entity.InstallationStatus;
import com.carbuildtracker.entity.Part;
import com.carbuildtracker.entity.Vehicle;
import com.carbuildtracker.exception.ResourceNotFoundException;
import com.carbuildtracker.repository.PartRepository;
import com.carbuildtracker.repository.VehicleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PartService {

    private final PartRepository partRepository;
    private final VehicleRepository vehicleRepository;

    public PartService(PartRepository partRepository, VehicleRepository vehicleRepository) {
        this.partRepository = partRepository;
        this.vehicleRepository = vehicleRepository;
    }

    public List<PartResponse> getPartsForVehicle(Long vehicleId, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
        return partRepository.findByVehicleId(vehicle.getId()).stream()
                .map(PartResponse::fromEntity)
                .toList();
    }

    @Transactional
    public PartResponse createPart(Long vehicleId, PartRequest request, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));

        Part part = new Part();
        part.setVehicle(vehicle);
        part.setName(request.getName());
        part.setBrand(request.getBrand());
        part.setPartNumber(request.getPartNumber());
        part.setCategory(request.getCategory());
        part.setCost(request.getCost());
        part.setPurchaseDate(request.getPurchaseDate());
        part.setStatus(request.getStatus() != null ? request.getStatus() : InstallationStatus.OWNED);
        part.setInstallationDate(request.getInstallationDate());
        part.setNotes(request.getNotes());

        Part saved = partRepository.save(part);
        return PartResponse.fromEntity(saved);
    }

    @Transactional
    public PartResponse updatePart(Long vehicleId, Long partId, PartRequest request, Long userId) {
        vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));

        Part part = partRepository.findByIdAndVehicleId(partId, vehicleId)
                .orElseThrow(() -> new ResourceNotFoundException("Part not found"));

        part.setName(request.getName());
        part.setBrand(request.getBrand());
        part.setPartNumber(request.getPartNumber());
        part.setCategory(request.getCategory());
        part.setCost(request.getCost());
        part.setPurchaseDate(request.getPurchaseDate());
        if (request.getStatus() != null) {
            part.setStatus(request.getStatus());
        }
        part.setInstallationDate(request.getInstallationDate());
        part.setNotes(request.getNotes());

        Part saved = partRepository.save(part);
        return PartResponse.fromEntity(saved);
    }

    @Transactional
    public PartResponse updatePartStatus(Long vehicleId, Long partId, PartStatusUpdateRequest request, Long userId) {
        vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));

        Part part = partRepository.findByIdAndVehicleId(partId, vehicleId)
                .orElseThrow(() -> new ResourceNotFoundException("Part not found"));

        part.setStatus(request.getStatus());
        if (request.getInstallationDate() != null) {
            part.setInstallationDate(request.getInstallationDate());
        }

        Part saved = partRepository.save(part);
        return PartResponse.fromEntity(saved);
    }

    @Transactional
    public void deletePart(Long vehicleId, Long partId, Long userId) {
        vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));

        Part part = partRepository.findByIdAndVehicleId(partId, vehicleId)
                .orElseThrow(() -> new ResourceNotFoundException("Part not found"));

        partRepository.delete(part);
    }
}
