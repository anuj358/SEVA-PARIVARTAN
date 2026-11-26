package org.sevaparivartan.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.sevaparivartan.dto.ApiResponse;
import org.sevaparivartan.dto.UpdatePreferenceRequest;
import org.sevaparivartan.model.KycDocument;
import org.sevaparivartan.model.TeacherProfile;
import org.sevaparivartan.security.UserPrincipal;
import org.sevaparivartan.service.ProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
@Tag(name = "Teacher Profile & KYC", description = "Teacher posting management, transfer preferences, and verification document upload")
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/me")
    @Operation(summary = "Get current teacher profile")
    public ResponseEntity<ApiResponse<TeacherProfile>> getMyProfile(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        TeacherProfile profile = profileService.getProfileByUserId(userPrincipal.getId());
        return ResponseEntity.ok(ApiResponse.ok(profile));
    }

    @PutMapping("/update-preference")
    @Operation(summary = "Update desired posting transfer preference")
    public ResponseEntity<ApiResponse<TeacherProfile>> updatePreference(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody UpdatePreferenceRequest request) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        TeacherProfile updated = profileService.updatePreferences(userPrincipal.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok("Transfer preferences updated successfully", updated));
    }

    @PostMapping("/kyc-upload")
    @Operation(summary = "Upload teacher service book / ID card for admin verification")
    public ResponseEntity<ApiResponse<KycDocument>> uploadKyc(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestBody KycDocument document) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        KycDocument saved = profileService.uploadKycDocument(userPrincipal.getId(), document);
        return ResponseEntity.ok(ApiResponse.ok("KYC document submitted for verification", saved));
    }
}
