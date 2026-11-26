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
public class ContactActionRequest {

    @NotBlank(message = "Target Profile ID is required")
    private String targetProfileId;

    private String message;
    private String action; // REQUEST, ACCEPT, REJECT
}
