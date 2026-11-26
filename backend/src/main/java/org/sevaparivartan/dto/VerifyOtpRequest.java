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
public class VerifyOtpRequest {
    private String email;
    private String mobile;
    private String destination;
    @NotBlank(message = "OTP code is required")
    private String otp;
    @Builder.Default
    private String type = "email";
}
