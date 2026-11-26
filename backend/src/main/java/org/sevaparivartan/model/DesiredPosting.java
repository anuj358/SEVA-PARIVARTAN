package org.sevaparivartan.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DesiredPosting {
    @Builder.Default
    private String state = "Uttar Pradesh";
    private String targetDistrict;
    private String preferredBlock;
    private Coordinates coordinates;
}
