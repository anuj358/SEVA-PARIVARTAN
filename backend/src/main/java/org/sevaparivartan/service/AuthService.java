package org.sevaparivartan.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.dto.*;
import org.sevaparivartan.model.*;
import org.sevaparivartan.repository.TeacherProfileRepository;
import org.sevaparivartan.repository.UserRepository;
import org.sevaparivartan.security.JwtTokenProvider;
import org.sevaparivartan.security.UserPrincipal;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Set;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final TeacherProfileRepository profileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    private final AuthenticationManager authenticationManager;
    private final OtpService otpService;
    private final LocationService locationService;

    public AuthResponse register(RegisterRequest request) {
        String cleanMobile = otpService.cleanMobileNumber(request.getMobile());
        String cleanEmail = request.getEmail() != null ? request.getEmail().trim().toLowerCase() : "";
        boolean isMobileChannel = "mobile".equalsIgnoreCase(request.getOtpType());

        // Validate channel input
        if (isMobileChannel) {
            if (cleanMobile.length() < 10) {
                throw new IllegalArgumentException("Please enter a valid 10-digit Indian mobile number");
            }
        } else {
            if (cleanEmail.isBlank() || !cleanEmail.contains("@")) {
                throw new IllegalArgumentException("Please enter a valid email address");
            }
        }

        // 1. Verify OTP
        boolean otpValid = otpService.verifyOtpForUser(cleanEmail, cleanMobile, request.getOtp());
        if (!otpValid) {
            String target = isMobileChannel ? ("+91 " + cleanMobile) : cleanEmail;
            throw new IllegalArgumentException("Invalid or expired OTP verification code for " + target);
        }

        // Generate identifiers
        String userEmail = !cleanEmail.isBlank() ? cleanEmail : (!cleanMobile.isBlank() ? cleanMobile + "@teacher.sevaparivartan.org" : "user" + System.currentTimeMillis() + "@sevaparivartan.org");
        String userMobile = !cleanMobile.isBlank() ? cleanMobile : null;

        // 2. Find or Create User
        User user = null;
        if (!cleanEmail.isBlank()) {
            user = userRepository.findByEmailIgnoreCase(cleanEmail).orElse(null);
        }
        if (user == null && !cleanMobile.isBlank()) {
            user = userRepository.findByMobile(cleanMobile).orElse(null);
        }

        if (user == null) {
            user = User.builder()
                    .email(userEmail)
                    .mobile(userMobile)
                    .passwordHash(passwordEncoder.encode(request.getPassword()))
                    .roles(Set.of(Role.ROLE_USER))
                    .isVerified(true)
                    .kycStatus("PENDING")
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();
        } else {
            user.setEmail(userEmail);
            if (userMobile != null) user.setMobile(userMobile);
            user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
            user.setVerified(true);
            user.setUpdatedAt(Instant.now());
        }

        user = userRepository.save(user);

        // 3. Coordinates lookup for Current and Desired Postings
        Coordinates currentCoord = request.getCurrentCoordinates() != null ? request.getCurrentCoordinates()
                : locationService.getCoordinatesForBlock(request.getCurrentDistrict(), request.getCurrentBlock());

        Coordinates desiredCoord = request.getDesiredCoordinates() != null ? request.getDesiredCoordinates()
                : locationService.getCoordinatesForBlock(request.getDesiredDistrict(), request.getDesiredBlock());

        String defaultEmpSuffix = !cleanMobile.isBlank() && cleanMobile.length() >= 5 
                ? cleanMobile.substring(cleanMobile.length() - 5) 
                : String.valueOf(System.currentTimeMillis() % 100000);

        // 4. Create or Update Teacher Profile
        PostingLocation currentPosting = PostingLocation.builder()
                .state("Uttar Pradesh")
                .district(request.getCurrentDistrict().trim())
                .block(request.getCurrentBlock().trim())
                .schoolName(request.getCurrentSchoolName() != null && !request.getCurrentSchoolName().isBlank() ? request.getCurrentSchoolName().trim() : "Primary School")
                .schoolAddress(request.getCurrentSchoolAddress() != null && !request.getCurrentSchoolAddress().isBlank() ? request.getCurrentSchoolAddress().trim() : request.getCurrentDistrict().trim())
                .coordinates(currentCoord)
                .build();

        DesiredPosting desiredPosting = DesiredPosting.builder()
                .state("Uttar Pradesh")
                .targetDistrict(request.getDesiredDistrict().trim())
                .preferredBlock(request.getDesiredBlock() != null ? request.getDesiredBlock().trim() : "")
                .coordinates(desiredCoord)
                .build();

        final String finalUserId = user.getId();
        TeacherProfile profile = profileRepository.findByUserId(finalUserId).orElse(null);
        if (profile == null) {
            profile = TeacherProfile.builder()
                    .userId(finalUserId)
                    .fullName(request.getFullName().trim())
                    .designation(request.getDesignation() != null ? request.getDesignation().trim() : "Primary Teacher (सहायक अध्यापक - प्राथमिक)")
                    .cadre("Primary")
                    .employeeId(request.getEmployeeId() != null && !request.getEmployeeId().isBlank() ? request.getEmployeeId().trim() : "UP-" + defaultEmpSuffix)
                    .currentPosting(currentPosting)
                    .desiredPosting(desiredPosting)
                    .mobile(userMobile)
                    .email(userEmail)
                    .kycStatus("PENDING")
                    .isActiveForMatching(true)
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();
        } else {
            profile.setFullName(request.getFullName().trim());
            profile.setDesignation(request.getDesignation() != null ? request.getDesignation().trim() : "Primary Teacher (सहायक अध्यापक - प्राथमिक)");
            if (request.getEmployeeId() != null && !request.getEmployeeId().isBlank()) {
                profile.setEmployeeId(request.getEmployeeId().trim());
            }
            profile.setCurrentPosting(currentPosting);
            profile.setDesiredPosting(desiredPosting);
            profile.setMobile(userMobile);
            profile.setEmail(userEmail);
            profile.setUpdatedAt(Instant.now());
        }

        profile = profileRepository.save(profile);

        // 6. Generate JWT
        String token = tokenProvider.generateTokenFromUser(user.getId(), user.getEmail(), user.getMobile(), "ROLE_USER");
        String refreshToken = tokenProvider.generateRefreshToken(user.getId());

        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshToken)
                .userId(user.getId())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .fullName(profile.getFullName())
                .roles(user.getRoles())
                .isVerified(user.isVerified())
                .kycStatus(user.getKycStatus())
                .profile(profile)
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        String identifier = request.getIdentifier().trim();
        String searchKey = identifier.contains("@") ? identifier.toLowerCase() : otpService.cleanMobileNumber(identifier);

        User user = userRepository.findByEmailIgnoreCase(searchKey)
                .or(() -> userRepository.findByMobile(searchKey))
                .orElseThrow(() -> new BadCredentialsException("Invalid login credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid login credentials");
        }

        String authPrincipal = user.getEmail() != null && !user.getEmail().isBlank() ? user.getEmail() : user.getMobile();
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(authPrincipal, request.getPassword())
        );

        String token = tokenProvider.generateToken(authentication);
        String refreshToken = tokenProvider.generateRefreshToken(user.getId());

        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElse(null);

        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshToken)
                .userId(user.getId())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .fullName(profile != null ? profile.getFullName() : user.getEmail())
                .roles(user.getRoles())
                .isVerified(user.isVerified())
                .kycStatus(user.getKycStatus())
                .profile(profile)
                .build();
    }

    public AuthResponse getCurrentUser(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + userId));

        TeacherProfile profile = profileRepository.findByUserId(userId).orElse(null);

        return AuthResponse.builder()
                .userId(user.getId())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .fullName(profile != null ? profile.getFullName() : user.getEmail())
                .roles(user.getRoles())
                .isVerified(user.isVerified())
                .kycStatus(user.getKycStatus())
                .profile(profile)
                .build();
    }
}
