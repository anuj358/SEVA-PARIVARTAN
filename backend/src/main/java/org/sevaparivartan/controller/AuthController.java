package org.sevaparivartan.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.sevaparivartan.dto.*;
import org.sevaparivartan.model.User;
import org.sevaparivartan.security.UserPrincipal;
import org.sevaparivartan.service.AuthService;
import org.sevaparivartan.service.OtpService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication & OTP", description = "UP teacher registration, login, dual-channel OTP generation, and JWT token issuance")
public class AuthController {

    private final AuthService authService;
    private final OtpService otpService;

    @PostMapping("/send-otp")
    @Operation(summary = "Generate and dispatch unified 6-digit OTP code to email and mobile simultaneously")
    public ResponseEntity<ApiResponse<SendOtpResponse>> sendOtp(@RequestBody SendOtpRequest request) {
        String email = request.getEmail();
        String mobile = request.getMobile();

        if ((email == null || email.isBlank()) && (mobile == null || mobile.isBlank())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Destination email or mobile number is required"));
        }

        SendOtpResponse response = otpService.generateAndSendUnifiedOtp(email, mobile);
        return ResponseEntity.ok(ApiResponse.ok("OTP sent successfully", response));
    }

    @PostMapping("/verify-otp")
    @Operation(summary = "Validate user OTP code")
    public ResponseEntity<ApiResponse<VerifyOtpResponse>> verifyOtp(@Valid @RequestBody VerifyOtpRequest request) {
        String email = request.getEmail();
        String mobile = request.getMobile() != null ? request.getMobile() : request.getDestination();

        boolean valid = otpService.verifyOtpForUser(email, mobile, request.getOtp());
        if (!valid) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid or expired OTP code"));
        }

        return ResponseEntity.ok(ApiResponse.ok("OTP verified successfully",
                VerifyOtpResponse.builder().verified(true).message("OTP verified successfully").build()));
    }

    @PostMapping("/register")
    @Operation(summary = "Register new UP teacher with validated OTP and generate JWT")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
        try {
            AuthResponse response = authService.register(request);
            return ResponseEntity.ok(ApiResponse.ok("Registration successful", response));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage() != null ? e.getMessage() : "Registration failed"));
        }
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate UP teacher or administrator by email/mobile and password")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(ApiResponse.ok("Login successful", response));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(ApiResponse.error("Invalid credentials. Please check your email/mobile and password."));
        }
    }

    @GetMapping("/me")
    @Operation(summary = "Retrieve current authenticated user session and teacher profile")
    public ResponseEntity<ApiResponse<AuthResponse>> getCurrentUser(@AuthenticationPrincipal UserPrincipal userPrincipal) {
        if (userPrincipal == null) {
            return ResponseEntity.status(401).body(ApiResponse.error("Not authenticated"));
        }
        AuthResponse response = authService.getCurrentUser(userPrincipal.getId());
        return ResponseEntity.ok(ApiResponse.ok(response));
    }
}
