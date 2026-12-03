package com.campushare.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
        @NotBlank(message = "Full name is required")
        String fullName,

        @NotBlank(message = "Email is required")
        @Pattern(regexp = "^[a-z-]+\\.\\d{7}@stu\\.cu\\.edu\\.ng$",
                 flags = Pattern.Flag.CASE_INSENSITIVE,
                 message = "Use your campus email, e.g. jdoe.2512345@stu.cu.edu.ng")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 8, message = "Password must be at least 8 characters")
        String password
) {}