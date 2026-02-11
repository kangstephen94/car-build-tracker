package com.carbuildtracker.controller;

import com.carbuildtracker.dto.LoginRequest;
import com.carbuildtracker.dto.AuthResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  @Autowired
  private AuthService authService;

  @PostMapping("/login")
  public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
    return ResponseEntity.ok(authService.login(request));
  }

  @PostMapping("/register")
  public ResponseEntity<Void> register(@RequestBody User user) {
    authService.register(user);
    return ResponseEntity.ok().build();
  }
}