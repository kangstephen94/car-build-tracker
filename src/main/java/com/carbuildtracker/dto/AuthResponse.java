package com.carbuildtracker.dto;

public class AuthResponse {
  private String token;
  private String email;
  private Long userId;
  private String username;

  public AuthResponse(String token, String email, Long userId, String username) {
    this.token = token;
    this.email = email;
    this.userId = userId;
    this.username = username;
  }

  public AuthResponse() {
  }

  // Getters
  public String getToken() {
    return token;
  }

  public String getEmail() {
    return email;
  }

  public Long getUserId() {
    return userId;
  }

  public String getUsername() {
    return username;
  }

  // Setters
  public void setToken(String token) {
    this.token = token;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public void setUserId(Long userId) {
    this.userId = userId;
  }

  public void setUsername(String username) {
    this.username = username;
  }
}
