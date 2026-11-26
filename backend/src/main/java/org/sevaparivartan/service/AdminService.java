package org.sevaparivartan.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.dto.AdminMetricsDto;
import org.sevaparivartan.model.KycDocument;
import org.sevaparivartan.model.TeacherProfile;
import org.sevaparivartan.model.User;
import org.sevaparivartan.repository.DistrictRepository;
import org.sevaparivartan.repository.KycDocumentRepository;
import org.sevaparivartan.repository.TeacherProfileRepository;
import org.sevaparivartan.repository.TransferRequestRepository;
import org.sevaparivartan.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final TeacherProfileRepository profileRepository;
    private final TransferRequestRepository transferRequestRepository;
    private final KycDocumentRepository kycDocumentRepository;
    private final DistrictRepository districtRepository;

    public AdminMetricsDto getMetrics() {
        long totalTeachers = profileRepository.count();
        long totalDistricts = districtRepository.count();
        if (totalDistricts == 0) totalDistricts = 75; // All UP districts

        long activeTransfers = transferRequestRepository.count();
        long pendingKyc = kycDocumentRepository.findByStatus("PENDING").size();
        long successfulMatches = transferRequestRepository.findAll().stream()
                .filter(tr -> "ACCEPTED".equalsIgnoreCase(tr.getStatus()))
                .count();

        List<TeacherProfile> profiles = profileRepository.findAll();

        Map<String, Long> topDistricts = profiles.stream()
                .filter(p -> p.getDesiredPosting() != null && p.getDesiredPosting().getTargetDistrict() != null)
                .collect(Collectors.groupingBy(p -> p.getDesiredPosting().getTargetDistrict(), Collectors.counting()));

        Map<String, Long> cadres = profiles.stream()
                .filter(p -> p.getDesignation() != null)
                .collect(Collectors.groupingBy(TeacherProfile::getDesignation, Collectors.counting()));

        return AdminMetricsDto.builder()
                .totalTeachers(totalTeachers)
                .totalDistricts(totalDistricts)
                .activeTransfers(activeTransfers)
                .pendingKycVerifications(pendingKyc)
                .successfulMutualMatches(successfulMatches)
                .topDistrictsByDemand(topDistricts)
                .cadreBreakdown(cadres)
                .build();
    }

    public List<TeacherProfile> getAllTeachers() {
        return profileRepository.findAll();
    }

    public List<KycDocument> getPendingKycDocuments() {
        return kycDocumentRepository.findByStatus("PENDING");
    }

    public KycDocument verifyKyc(String kycDocId, boolean approved, String remarks, String adminId) {
        KycDocument doc = kycDocumentRepository.findById(kycDocId)
                .orElseThrow(() -> new IllegalArgumentException("KYC document not found: " + kycDocId));

        String newStatus = approved ? "VERIFIED" : "REJECTED";
        doc.setStatus(newStatus);
        doc.setVerifiedBy(adminId);
        doc.setRemarks(remarks);
        doc.setVerifiedAt(Instant.now());

        KycDocument saved = kycDocumentRepository.save(doc);

        // Update profile & user
        if (doc.getProfileId() != null) {
            profileRepository.findById(doc.getProfileId()).ifPresent(p -> {
                p.setKycStatus(newStatus);
                profileRepository.save(p);
            });
        }
        if (doc.getUserId() != null) {
            userRepository.findById(doc.getUserId()).ifPresent(u -> {
                u.setKycStatus(newStatus);
                userRepository.save(u);
            });
        }

        return saved;
    }
}
