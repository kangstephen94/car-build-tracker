package com.carbuildtracker.dto;

import com.carbuildtracker.entity.User;

public class UserSummaryResponse {

    private Long id;
    private String username;

    public static UserSummaryResponse fromEntity(User user) {
        UserSummaryResponse response = new UserSummaryResponse();
        response.setId(user.getId());
        response.setUsername(user.getUsername());
        return response;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    // Setters
    public void setId(Long id) {
        this.id = id;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
