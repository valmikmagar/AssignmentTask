package com.example.backend.dto;

import com.example.backend.model.Role;
import jakarta.validation.constraints.*;

public record RegisterRequest(

    @NotBlank String name,

    @NotBlank @Email String email,

    @NotBlank @Size(min = 6) String password,

    @NotNull Role role

) {}