package org.sevaparivartan.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PostingLocation {
    @Builder.Default
    private String state = "Uttar Pradesh";
    private String district;
    private String block;
    private String schoolName;
    private String schoolAddress;
    private Coordinates coordinates;
}
