package org.sevaparivartan.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sevaparivartan.model.Coordinates;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePreferenceRequest {

    @NotBlank(message = "Target District is required")
    private String targetDistrict;

    private String preferredBlock;
    private Coordinates coordinates;
    private String alternateContact;
    private String bio;
}
