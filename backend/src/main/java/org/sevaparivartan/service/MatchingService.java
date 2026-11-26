package org.sevaparivartan.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.dto.MatchCandidateDto;
import org.sevaparivartan.model.Coordinates;
import org.sevaparivartan.model.TeacherProfile;
import org.sevaparivartan.model.TransferRequest;
import org.sevaparivartan.repository.TeacherProfileRepository;
import org.sevaparivartan.repository.TransferRequestRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class MatchingService {

    private final TeacherProfileRepository profileRepository;
    private final TransferRequestRepository transferRequestRepository;
    private final LocationService locationService;

    private static final double EARTH_RADIUS_KM = 6371.0;

    /**
     * Compute Haversine distance between two coordinates in kilometers
     */
    public double calculateHaversineDistance(Coordinates c1, Coordinates c2) {
        if (c1 == null || c2 == null || c1.getLat() == null || c2.getLat() == null ||
                c1.getLng() == null || c2.getLng() == null) {
            return 50.0; // fallback default
        }

        double lat1 = Math.toRadians(c1.getLat());
        double lon1 = Math.toRadians(c1.getLng());
        double lat2 = Math.toRadians(c2.getLat());
        double lon2 = Math.toRadians(c2.getLng());

        double dlat = lat2 - lat1;
        double dlon = lon2 - lon1;

        double a = Math.sin(dlat / 2) * Math.sin(dlat / 2) +
                Math.cos(lat1) * Math.cos(lat2) *
                        Math.sin(dlon / 2) * Math.sin(dlon / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return Math.round((EARTH_RADIUS_KM * c) * 10.0) / 10.0;
    }

    /**
     * Calculate reciprocal compatibility score (0 - 100%)
     */
    public double calculateMatchScore(TeacherProfile myProfile, TeacherProfile otherProfile) {
        if (myProfile == null || otherProfile == null) return 0.0;

        String myCurrentDistrict = myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getDistrict() : "";
        String myCurrentBlock = myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getBlock() : "";
        String myDesiredDistrict = myProfile.getDesiredPosting() != null ? myProfile.getDesiredPosting().getTargetDistrict() : "";
        String myDesiredBlock = myProfile.getDesiredPosting() != null ? myProfile.getDesiredPosting().getPreferredBlock() : "";

        String otherCurrentDistrict = otherProfile.getCurrentPosting() != null ? otherProfile.getCurrentPosting().getDistrict() : "";
        String otherCurrentBlock = otherProfile.getCurrentPosting() != null ? otherProfile.getCurrentPosting().getBlock() : "";
        String otherDesiredDistrict = otherProfile.getDesiredPosting() != null ? otherProfile.getDesiredPosting().getTargetDistrict() : "";
        String otherDesiredBlock = otherProfile.getDesiredPosting() != null ? otherProfile.getDesiredPosting().getPreferredBlock() : "";

        // Check exact reciprocal match
        boolean iWantTheirDistrict = myDesiredDistrict.equalsIgnoreCase(otherCurrentDistrict);
        boolean theyWantMyDistrict = otherDesiredDistrict.equalsIgnoreCase(myCurrentDistrict);

        if (!iWantTheirDistrict || !theyWantMyDistrict) {
            // If districts do not cross-match, check proximity
            return calculateProximityMatchScore(myProfile, otherProfile);
        }

        // Mutual District Match confirmed (Base 80%)
        double score = 80.0;

        // Block match bonus
        boolean exactBlockReciprocal = false;
        if (myDesiredBlock != null && !myDesiredBlock.isBlank() &&
                otherCurrentBlock != null && !otherCurrentBlock.isBlank() &&
                myDesiredBlock.equalsIgnoreCase(otherCurrentBlock)) {
            score += 10.0;
            if (otherDesiredBlock != null && !otherDesiredBlock.isBlank() &&
                    myCurrentBlock != null && !myCurrentBlock.isBlank() &&
                    otherDesiredBlock.equalsIgnoreCase(myCurrentBlock)) {
                score += 10.0;
                exactBlockReciprocal = true;
            }
        }

        // Cadre / Designation compatibility check
        if (myProfile.getDesignation() != null && otherProfile.getDesignation() != null) {
            if (myProfile.getDesignation().equalsIgnoreCase(otherProfile.getDesignation())) {
                score = Math.min(100.0, score + 5.0);
            }
        }

        if (exactBlockReciprocal) {
            return 100.0;
        }

        return Math.min(99.0, Math.max(70.0, score));
    }

    private double calculateProximityMatchScore(TeacherProfile myProfile, TeacherProfile otherProfile) {
        // Evaluate if one party wants the district and distance is small
        String myDesiredDistrict = myProfile.getDesiredPosting() != null ? myProfile.getDesiredPosting().getTargetDistrict() : "";
        String otherCurrentDistrict = otherProfile.getCurrentPosting() != null ? otherProfile.getCurrentPosting().getDistrict() : "";

        if (myDesiredDistrict.equalsIgnoreCase(otherCurrentDistrict)) {
            // Single direction match
            return 60.0;
        }

        // Compute geographic distance between desired locations
        Coordinates myDesiredCoord = myProfile.getDesiredPosting() != null ? myProfile.getDesiredPosting().getCoordinates() : null;
        Coordinates otherCurrentCoord = otherProfile.getCurrentPosting() != null ? otherProfile.getCurrentPosting().getCoordinates() : null;

        double distance = calculateHaversineDistance(myDesiredCoord, otherCurrentCoord);
        if (distance < 30.0) {
            return 65.0;
        } else if (distance < 70.0) {
            return 50.0;
        } else if (distance < 120.0) {
            return 40.0;
        }
        return 20.0;
    }

    /**
     * Find best mutual transfer matches for a teacher profile
     */
    public List<MatchCandidateDto> findMatchesForProfile(TeacherProfile myProfile) {
        if (myProfile == null) return Collections.emptyList();

        List<TeacherProfile> allProfiles = profileRepository.findByIsActiveForMatchingTrue();
        List<TransferRequest> userRequests = transferRequestRepository.findBySenderProfileIdOrReceiverProfileId(
                myProfile.getId(), myProfile.getId());

        Map<String, TransferRequest> requestMap = new HashMap<>();
        for (TransferRequest tr : userRequests) {
            String otherProfileId = tr.getSenderProfileId().equals(myProfile.getId())
                    ? tr.getReceiverProfileId()
                    : tr.getSenderProfileId();
            requestMap.put(otherProfileId, tr);
        }

        List<MatchCandidateDto> candidates = new ArrayList<>();

        for (TeacherProfile candidate : allProfiles) {
            // Exclude own profile
            if (candidate.getId() != null && candidate.getId().equals(myProfile.getId())) continue;
            if (candidate.getUserId() != null && candidate.getUserId().equals(myProfile.getUserId())) continue;

            double score = calculateMatchScore(myProfile, candidate);
            if (score < 30.0) continue; // filter low matches

            Coordinates myLoc = myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getCoordinates() : null;
            Coordinates candLoc = candidate.getCurrentPosting() != null ? candidate.getCurrentPosting().getCoordinates() : null;
            double distanceKm = calculateHaversineDistance(myLoc, candLoc);

            TransferRequest tr = requestMap.get(candidate.getId());
            String contactStatus = "NONE";
            String contactRequestId = null;
            if (tr != null) {
                contactRequestId = tr.getId();
                if ("ACCEPTED".equalsIgnoreCase(tr.getStatus())) {
                    contactStatus = "ACCEPTED";
                } else if ("REJECTED".equalsIgnoreCase(tr.getStatus())) {
                    contactStatus = "REJECTED";
                } else if (tr.getSenderProfileId().equals(myProfile.getId())) {
                    contactStatus = "SENT_PENDING";
                } else {
                    contactStatus = "RECEIVED_PENDING";
                }
            }

            boolean isUnlocked = "ACCEPTED".equalsIgnoreCase(contactStatus);
            String maskedName = maskName(candidate.getFullName());
            String maskedEmployeeId = maskEmployeeId(candidate.getEmployeeId());

            candidates.add(MatchCandidateDto.builder()
                    .profileId(candidate.getId())
                    .userId(candidate.getUserId())
                    .maskedName(isUnlocked ? candidate.getFullName() : maskedName)
                    .fullName(isUnlocked ? candidate.getFullName() : null)
                    .designation(candidate.getDesignation())
                    .cadre(candidate.getCadre())
                    .employeeIdMasked(isUnlocked ? candidate.getEmployeeId() : maskedEmployeeId)
                    .currentPosting(candidate.getCurrentPosting())
                    .desiredPosting(candidate.getDesiredPosting())
                    .matchScore(score)
                    .isExactReciprocalMatch(score >= 95.0)
                    .distanceKm(distanceKm)
                    .contactRequestStatus(contactStatus)
                    .contactRequestId(contactRequestId)
                    .phone(isUnlocked ? candidate.getMobile() : null)
                    .email(isUnlocked ? candidate.getEmail() : null)
                    .bio(candidate.getBio())
                    .build());
        }

        // Sort descending by match score and ascending by distance
        candidates.sort((a, b) -> {
            int scoreComp = Double.compare(b.getMatchScore(), a.getMatchScore());
            if (scoreComp != 0) return scoreComp;
            return Double.compare(a.getDistanceKm(), b.getDistanceKm());
        });

        return candidates;
    }

    private String maskName(String name) {
        if (name == null || name.isBlank()) return "Teacher Candidate";
        String[] parts = name.trim().split("\\s+");
        if (parts.length == 1) {
            String p = parts[0];
            return p.length() > 2 ? p.substring(0, 2) + "***" : p + "***";
        }
        return parts[0] + " " + parts[1].charAt(0) + "***";
    }

    private String maskEmployeeId(String empId) {
        if (empId == null || empId.isBlank()) return "UP-****";
        if (empId.length() <= 3) return "UP-***";
        return empId.substring(0, 2) + "****" + empId.substring(empId.length() - 2);
    }
}
