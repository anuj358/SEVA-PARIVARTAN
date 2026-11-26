package org.sevaparivartan.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequest {

    @NotBlank(message = "Identifier (Email or Mobile) is required")
    private String identifier; // Accepts email OR 10-digit mobile

    @NotBlank(message = "Password is required")
    private String password;
}
