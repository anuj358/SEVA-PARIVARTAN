package org.sevaparivartan.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.dto.ContactActionRequest;
import org.sevaparivartan.dto.UpdatePreferenceRequest;
import org.sevaparivartan.model.*;
import org.sevaparivartan.repository.KycDocumentRepository;
import org.sevaparivartan.repository.TeacherProfileRepository;
import org.sevaparivartan.repository.TransferRequestRepository;
import org.sevaparivartan.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProfileService {

    private final TeacherProfileRepository profileRepository;
    private final TransferRequestRepository transferRequestRepository;
    private final KycDocumentRepository kycDocumentRepository;
    private final UserRepository userRepository;
    private final LocationService locationService;
    private final MatchingService matchingService;

    public TeacherProfile getProfileByUserId(String userId) {
        return profileRepository.findByUserId(userId)
                .orElseThrow(() -> new IllegalArgumentException("Profile not found for user: " + userId));
    }

    public TeacherProfile updatePreferences(String userId, UpdatePreferenceRequest req) {
        TeacherProfile profile = getProfileByUserId(userId);

        Coordinates desiredCoord = req.getCoordinates() != null ? req.getCoordinates()
                : locationService.getCoordinatesForBlock(req.getTargetDistrict(), req.getPreferredBlock());

        DesiredPosting desiredPosting = DesiredPosting.builder()
                .state("Uttar Pradesh")
                .targetDistrict(req.getTargetDistrict().trim())
                .preferredBlock(req.getPreferredBlock() != null ? req.getPreferredBlock().trim() : "")
                .coordinates(desiredCoord)
                .build();

        profile.setDesiredPosting(desiredPosting);
        if (req.getAlternateContact() != null) profile.setAlternateContact(req.getAlternateContact().trim());
        if (req.getBio() != null) profile.setBio(req.getBio().trim());
        profile.setUpdatedAt(Instant.now());

        return profileRepository.save(profile);
    }

    public TransferRequest handleContactAction(String userId, ContactActionRequest req) {
        TeacherProfile myProfile = getProfileByUserId(userId);
        TeacherProfile targetProfile = profileRepository.findById(req.getTargetProfileId())
                .orElseThrow(() -> new IllegalArgumentException("Target teacher profile not found"));

        if ("REQUEST".equalsIgnoreCase(req.getAction())) {
            // Check if existing request exists
            List<TransferRequest> existing = transferRequestRepository.findBySenderProfileIdOrReceiverProfileId(
                    myProfile.getId(), myProfile.getId());

            for (TransferRequest tr : existing) {
                if (tr.getSenderProfileId().equals(targetProfile.getId()) || tr.getReceiverProfileId().equals(targetProfile.getId())) {
                    return tr;
                }
            }

            double score = matchingService.calculateMatchScore(myProfile, targetProfile);
            double dist = matchingService.calculateHaversineDistance(
                    myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getCoordinates() : null,
                    targetProfile.getCurrentPosting() != null ? targetProfile.getCurrentPosting().getCoordinates() : null
            );

            TransferRequest tr = TransferRequest.builder()
                    .senderUserId(userId)
                    .senderProfileId(myProfile.getId())
                    .senderName(myProfile.getFullName())
                    .senderDistrict(myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getDistrict() : "")
                    .senderBlock(myProfile.getCurrentPosting() != null ? myProfile.getCurrentPosting().getBlock() : "")
                    .senderDesignation(myProfile.getDesignation())
                    .receiverUserId(targetProfile.getUserId())
                    .receiverProfileId(targetProfile.getId())
                    .receiverName(targetProfile.getFullName())
                    .receiverDistrict(targetProfile.getCurrentPosting() != null ? targetProfile.getCurrentPosting().getDistrict() : "")
                    .receiverBlock(targetProfile.getCurrentPosting() != null ? targetProfile.getCurrentPosting().getBlock() : "")
                    .receiverDesignation(targetProfile.getDesignation())
                    .matchScore(score)
                    .distanceKm(dist)
                    .status("PENDING")
                    .message(req.getMessage() != null ? req.getMessage() : "Mutual transfer contact request")
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            return transferRequestRepository.save(tr);
        } else if ("ACCEPT".equalsIgnoreCase(req.getAction())) {
            // Find incoming request
            List<TransferRequest> requests = transferRequestRepository.findBySenderProfileIdOrReceiverProfileId(
                    myProfile.getId(), myProfile.getId());

            for (TransferRequest tr : requests) {
                if (tr.getSenderProfileId().equals(targetProfile.getId()) && tr.getReceiverProfileId().equals(myProfile.getId())) {
                    tr.setStatus("ACCEPTED");
                    tr.setUpdatedAt(Instant.now());
                    return transferRequestRepository.save(tr);
                }
            }
            throw new IllegalArgumentException("No pending contact request found from candidate");
        } else if ("REJECT".equalsIgnoreCase(req.getAction())) {
            List<TransferRequest> requests = transferRequestRepository.findBySenderProfileIdOrReceiverProfileId(
                    myProfile.getId(), myProfile.getId());

            for (TransferRequest tr : requests) {
                if (tr.getSenderProfileId().equals(targetProfile.getId()) && tr.getReceiverProfileId().equals(myProfile.getId())) {
                    tr.setStatus("REJECTED");
                    tr.setUpdatedAt(Instant.now());
                    return transferRequestRepository.save(tr);
                }
            }
            throw new IllegalArgumentException("No contact request found to reject");
        }

        throw new IllegalArgumentException("Unknown contact action: " + req.getAction());
    }

    public List<TransferRequest> getMyTransferRequests(String userId) {
        TeacherProfile profile = getProfileByUserId(userId);
        return transferRequestRepository.findBySenderProfileIdOrReceiverProfileId(profile.getId(), profile.getId());
    }

    public KycDocument uploadKycDocument(String userId, KycDocument doc) {
        TeacherProfile profile = getProfileByUserId(userId);
        doc.setUserId(userId);
        doc.setProfileId(profile.getId());
        doc.setTeacherName(profile.getFullName());
        doc.setDistrict(profile.getCurrentPosting() != null ? profile.getCurrentPosting().getDistrict() : "");
        doc.setBlock(profile.getCurrentPosting() != null ? profile.getCurrentPosting().getBlock() : "");
        doc.setStatus("PENDING");
        doc.setUploadedAt(Instant.now());

        KycDocument saved = kycDocumentRepository.save(doc);

        // Update profile
        profile.setKycStatus("PENDING");
        profile.setKycDocumentUrl(doc.getFileDataUrl());
        profileRepository.save(profile);

        // Update user
        userRepository.findById(userId).ifPresent(u -> {
            u.setKycStatus("PENDING");
            userRepository.save(u);
        });

        return saved;
    }
}
