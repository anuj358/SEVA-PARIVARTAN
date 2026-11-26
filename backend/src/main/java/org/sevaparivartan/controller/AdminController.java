package org.sevaparivartan.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.sevaparivartan.dto.AdminMetricsDto;
import org.sevaparivartan.dto.ApiResponse;
import org.sevaparivartan.model.KycDocument;
import org.sevaparivartan.model.TeacherProfile;
import org.sevaparivartan.security.UserPrincipal;
import org.sevaparivartan.service.AdminService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Oversight & Verifications", description = "Administration metrics, teacher list, and teacher service book verification")
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/metrics")
    @Operation(summary = "Get admin metrics dashboard counters")
    public ResponseEntity<ApiResponse<AdminMetricsDto>> getMetrics() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getMetrics()));
    }

    @GetMapping("/teachers")
    @Operation(summary = "Get list of all registered teachers across 75 UP districts")
    public ResponseEntity<ApiResponse<List<TeacherProfile>>> getTeachers() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getAllTeachers()));
    }

    @GetMapping("/kyc-pending")
    @Operation(summary = "Get pending KYC verification documents")
    public ResponseEntity<ApiResponse<List<KycDocument>>> getPendingKyc() {
        return ResponseEntity.ok(ApiResponse.ok(adminService.getPendingKycDocuments()));
    }

    @PostMapping("/verify-kyc")
    @Operation(summary = "Approve or reject teacher KYC document")
    public ResponseEntity<ApiResponse<KycDocument>> verifyKyc(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @RequestBody Map<String, Object> payload) {

        String docId = (String) payload.get("documentId");
        boolean approved = Boolean.TRUE.equals(payload.get("approved"));
        String remarks = (String) payload.getOrDefault("remarks", approved ? "Verified by Admin" : "Document unclear");
        String adminId = userPrincipal != null ? userPrincipal.getId() : "admin";

        KycDocument doc = adminService.verifyKyc(docId, approved, remarks, adminId);
        return ResponseEntity.ok(ApiResponse.ok("KYC verification updated", doc));
    }
}
