package org.sevaparivartan.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sevaparivartan.model.Coordinates;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "Full name is required")
    private String fullName;

    private String email;

    private String mobile;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    private String designation; // Primary Teacher, Assistant Teacher, etc.
    private String employeeId;  // EHMS Code

    // Current Posting (Strictly UP)
    @Builder.Default
    private String currentState = "Uttar Pradesh";

    @NotBlank(message = "Current District is required")
    private String currentDistrict;

    @NotBlank(message = "Current Block is required")
    private String currentBlock;

    private String currentSchoolName;
    private String currentSchoolAddress;
    private Coordinates currentCoordinates;

    // Desired Posting (Strictly UP)
    @Builder.Default
    private String desiredState = "Uttar Pradesh";

    @NotBlank(message = "Desired District is required")
    private String desiredDistrict;

    private String desiredBlock;
    private Coordinates desiredCoordinates;

    // OTP validation
    @NotBlank(message = "OTP is required for registration")
    private String otp;

    @Builder.Default
    private String otpType = "email"; // "email" or "mobile"
}
