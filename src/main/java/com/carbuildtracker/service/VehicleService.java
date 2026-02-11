package com.carbuildtracker.service;

import com.carbuildtracker.dto.VehicleRequest;
import com.carbuildtracker.dto.VehicleResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.entity.Vehicle;
import com.carbuildtracker.exception.ResourceNotFoundException;
import com.carbuildtracker.repository.VehicleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    public VehicleService(VehicleRepository vehicleRepository) {
        this.vehicleRepository = vehicleRepository;
    }

    public List<VehicleResponse> getVehiclesForUser(Long userId) {
        return vehicleRepository.findByUserId(userId).stream()
                .map(VehicleResponse::fromEntity)
                .toList();
    }

    public VehicleResponse getVehicleById(Long vehicleId, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
        return VehicleResponse.fromEntityWithParts(vehicle);
    }

    @Transactional
    public VehicleResponse createVehicle(VehicleRequest request, User user) {
        Vehicle vehicle = new Vehicle();
        vehicle.setUser(user);
        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setYear(request.getYear());
        vehicle.setTrim(request.getTrim());
        vehicle.setNickname(request.getNickname());

        Vehicle saved = vehicleRepository.save(vehicle);
        return VehicleResponse.fromEntity(saved);
    }

    @Transactional
    public VehicleResponse updateVehicle(Long vehicleId, VehicleRequest request, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));

        vehicle.setMake(request.getMake());
        vehicle.setModel(request.getModel());
        vehicle.setYear(request.getYear());
        vehicle.setTrim(request.getTrim());
        vehicle.setNickname(request.getNickname());

        Vehicle saved = vehicleRepository.save(vehicle);
        return VehicleResponse.fromEntity(saved);
    }

    @Transactional
    public void deleteVehicle(Long vehicleId, Long userId) {
        Vehicle vehicle = vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
        vehicleRepository.delete(vehicle);
    }
}
