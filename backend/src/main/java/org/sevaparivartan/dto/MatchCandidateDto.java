package org.sevaparivartan.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sevaparivartan.model.DesiredPosting;
import org.sevaparivartan.model.PostingLocation;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MatchCandidateDto {

    private String profileId;
    private String userId;
    private String maskedName;      // e.g. "Ramesh S***" or full name if contact unlocked
    private String fullName;        // only populated when request is accepted
    private String designation;
    private String cadre;
    private String employeeIdMasked;

    private PostingLocation currentPosting;
    private DesiredPosting desiredPosting;

    private Double matchScore;      // 0 to 100%
    private boolean isExactReciprocalMatch;
    private Double distanceKm;      // Geodesic distance in km

    // Contact Unlock status
    private String contactRequestStatus; // NONE, SENT_PENDING, RECEIVED_PENDING, ACCEPTED, REJECTED
    private String contactRequestId;
    private String phone;           // only populated if ACCEPTED
    private String email;           // only populated if ACCEPTED
    private String bio;
}
