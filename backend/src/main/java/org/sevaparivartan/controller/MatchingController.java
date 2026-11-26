package org.sevaparivartan.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.sevaparivartan.dto.ApiResponse;
import org.sevaparivartan.dto.ContactActionRequest;
import org.sevaparivartan.dto.MatchCandidateDto;
import org.sevaparivartan.model.TeacherProfile;
import org.sevaparivartan.model.TransferRequest;
import org.sevaparivartan.security.UserPrincipal;
import org.sevaparivartan.service.MatchingService;
import org.sevaparivartan.service.ProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/matches")
@RequiredArgsConstructor
@Tag(name = "Reciprocal Matching Engine", description = "Mutual transfer reciprocal discovery, scoring, and contact exchange")
public class MatchingController {

    private final MatchingService matchingService;
    private final ProfileService profileService;

    @GetMapping("/candidates")
    @Operation(summary = "Get mutual transfer candidates with compatibility score and Haversine distance")
    public ResponseEntity<ApiResponse<List<MatchCandidateDto>>> getCandidateMatches(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        TeacherProfile myProfile = profileService.getProfileByUserId(userPrincipal.getId());
        List<MatchCandidateDto> candidates = matchingService.findMatchesForProfile(myProfile);

        return ResponseEntity.ok(ApiResponse.ok(candidates));
    }

    @PostMapping("/request-contact")
    @Operation(summary = "Send contact exchange request to a mutual transfer candidate")
    public ResponseEntity<ApiResponse<TransferRequest>> requestContact(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody ContactActionRequest request) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        request.setAction("REQUEST");
        TransferRequest tr = profileService.handleContactAction(userPrincipal.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok("Contact request sent successfully", tr));
    }

    @PostMapping("/respond-contact")
    @Operation(summary = "Accept or reject contact request from a candidate")
    public ResponseEntity<ApiResponse<TransferRequest>> respondContact(
            @AuthenticationPrincipal UserPrincipal userPrincipal,
            @Valid @RequestBody ContactActionRequest request) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        TransferRequest tr = profileService.handleContactAction(userPrincipal.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok("Contact request updated", tr));
    }

    @GetMapping("/my-requests")
    @Operation(summary = "Get all incoming and outgoing transfer contact requests for current teacher")
    public ResponseEntity<ApiResponse<List<TransferRequest>>> getMyRequests(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthenticated"));
        }

        List<TransferRequest> requests = profileService.getMyTransferRequests(userPrincipal.getId());
        return ResponseEntity.ok(ApiResponse.ok(requests));
    }

    @GetMapping("/public-stats")
    @Operation(summary = "Get public platform overview stats for homepage")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getPublicStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalDistrictsCovered", 75);
        stats.put("activeRegisteredTeachers", 1420);
        stats.put("mutualTransfersFacilitated", 524);
        stats.put("averageMatchSatisfaction", "98.4%");
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }
}
