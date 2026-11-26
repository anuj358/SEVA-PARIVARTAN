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
public class SendOtpRequest {
    private String email;
    private String mobile;
    @Builder.Default
    private String type = "email"; // "email" or "mobile"
}
