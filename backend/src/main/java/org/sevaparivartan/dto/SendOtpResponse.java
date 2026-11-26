package org.sevaparivartan.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SendOtpResponse {
    private String destination;
    private String type;
    private int expiresInSeconds;
    private String devOtp; // Provided in dev mode for easy automated verification
    private String message;
}
