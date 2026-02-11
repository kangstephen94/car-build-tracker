package com.carbuildtracker.service;

import com.carbuildtracker.dto.LoginRequest;
import com.carbuildtracker.dto.AuthResponse;
import com.carbuildtracker.entity.User;
import com.carbuildtracker.repository.UserRepository;
import com.carbuildtracker.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
  @Autowired
  private UserRepository userRepository;

  @Autowired
  private PasswordEncoder passwordEncoder;

  @Autowired
  private JwtUtil jwtUtil;

  public AuthResponse login(LoginRequest request) {
    User user = userRepository.findByEmail(request.getEmail())
        .orElseThrow(() -> new RuntimeException("User not found"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
      throw new RuntimeException("Invalid password");
    }

    String token = jwtUtil.generateToken(user.getEmail());
    return new AuthResponse(token, user.getEmail(), user.getId(), user.getUsername());
  }

  public void register(User user) {
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    userRepository.save(user);
  }
}