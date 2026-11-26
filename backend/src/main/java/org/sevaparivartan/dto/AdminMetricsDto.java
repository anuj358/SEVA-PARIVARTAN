package org.sevaparivartan.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminMetricsDto {
    private long totalTeachers;
    private long totalDistricts;
    private long activeTransfers;
    private long pendingKycVerifications;
    private long successfulMutualMatches;
    private Map<String, Long> topDistrictsByDemand;
    private Map<String, Long> cadreBreakdown;
}
