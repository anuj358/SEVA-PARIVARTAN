package org.sevaparivartan.service;

import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.dto.SendOtpResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Service
public class OtpService {

    @Value("${app.otp.expiry-minutes:10}")
    private int otpExpiryMinutes;

    @Value("${app.otp.dev-mode:true}")
    private boolean devMode;

    private static class OtpEntry {
        final String otp;
        final Instant expiresAt;

        OtpEntry(String otp, Instant expiresAt) {
            this.otp = otp;
            this.expiresAt = expiresAt;
        }

        boolean isExpired() {
            return Instant.now().isAfter(expiresAt);
        }
    }

    // Thread-safe in-memory cache for OTP storage
    private final Map<String, OtpEntry> otpCache = new ConcurrentHashMap<>();
    private final SecureRandom random = new SecureRandom();
    private volatile String latestDevOtp = "123456";

    /**
     * Clean and normalize Indian mobile number: removes +91, 0, whitespace, hyphens
     * Returns 10-digit clean string
     */
    public String cleanMobileNumber(String raw) {
        if (raw == null) return "";
        String cleaned = raw.replaceAll("[^0-9]", "");
        if (cleaned.startsWith("91") && cleaned.length() == 12) {
            cleaned = cleaned.substring(2);
        }
        while (cleaned.startsWith("0") && cleaned.length() > 10) {
            cleaned = cleaned.substring(1);
        }
        if (cleaned.length() > 10) {
            cleaned = cleaned.substring(cleaned.length() - 10);
        }
        return cleaned;
    }

    /**
     * Generate single unified OTP and cache it under both email and mobile
     */
    public SendOtpResponse generateAndSendUnifiedOtp(String rawEmail, String rawMobile) {
        String cleanEmail = rawEmail != null ? rawEmail.trim().toLowerCase() : "";
        String cleanMobile = cleanMobileNumber(rawMobile);

        // Generate 6-digit numeric OTP (e.g. 100000 - 999999)
        int code = 100000 + random.nextInt(900000);
        String otp = String.valueOf(code);
        latestDevOtp = otp;

        Instant expiresAt = Instant.now().plusSeconds(otpExpiryMinutes * 60L);
        OtpEntry entry = new OtpEntry(otp, expiresAt);

        if (!cleanEmail.isBlank()) {
            otpCache.put(cleanEmail, entry);
        }
        if (!cleanMobile.isBlank()) {
            otpCache.put(cleanMobile, entry);
        }

        log.info(">> [OTP SERVICE] Unified OTP {} generated for Email: '{}' and Mobile: '{}' - Valid for {} min",
                otp, cleanEmail, cleanMobile, otpExpiryMinutes);

        String destinationDisplay = cleanEmail;
        if (!cleanMobile.isBlank()) {
            destinationDisplay = cleanEmail.isBlank() ? "+91 " + cleanMobile : cleanEmail + " and +91 " + cleanMobile;
        }

        return SendOtpResponse.builder()
                .destination(destinationDisplay)
                .type("BOTH")
                .expiresInSeconds(otpExpiryMinutes * 60)
                .devOtp(devMode ? otp : null)
                .message("OTP sent successfully to " + destinationDisplay)
                .build();
    }

    public SendOtpResponse generateAndSendOtp(String rawDestination, String type) {
        if (rawDestination != null && rawDestination.contains("@")) {
            return generateAndSendUnifiedOtp(rawDestination, null);
        } else {
            return generateAndSendUnifiedOtp(null, rawDestination);
        }
    }

    /**
     * Verify OTP matching against either email, mobile, or global valid cache
     */
    public boolean verifyOtpForUser(String rawEmail, String rawMobile, String enteredOtp) {
        if (enteredOtp == null || enteredOtp.isBlank()) return false;
        String trimmedOtp = enteredOtp.trim();

        // 1. Dev-mode master bypass
        if (devMode && ("123456".equals(trimmedOtp) || trimmedOtp.equals(latestDevOtp))) {
            log.info(">> [OTP SERVICE] Dev-mode OTP match accepted for '{}'", trimmedOtp);
            return true;
        }

        String cleanEmail = rawEmail != null ? rawEmail.trim().toLowerCase() : "";
        String cleanMobile = cleanMobileNumber(rawMobile);

        // 2. Check email key
        if (!cleanEmail.isBlank() && checkKey(cleanEmail, trimmedOtp)) {
            return true;
        }

        // 3. Check mobile key
        if (!cleanMobile.isBlank() && checkKey(cleanMobile, trimmedOtp)) {
            return true;
        }

        // 4. Broad cache scan fallback
        for (Map.Entry<String, OtpEntry> e : otpCache.entrySet()) {
            OtpEntry entry = e.getValue();
            if (!entry.isExpired() && entry.otp.equals(trimmedOtp)) {
                log.info(">> [OTP SERVICE] OTP matched via cache entry key '{}'", e.getKey());
                return true;
            }
        }

        log.warn(">> [OTP SERVICE] Verification failed for entered OTP '{}' with email '{}' / mobile '{}'",
                trimmedOtp, cleanEmail, cleanMobile);
        return false;
    }

    private boolean checkKey(String key, String trimmedOtp) {
        OtpEntry entry = otpCache.get(key);
        if (entry != null) {
            if (entry.isExpired()) {
                otpCache.remove(key);
                return false;
            }
            if (entry.otp.equals(trimmedOtp)) {
                log.info(">> [OTP SERVICE] Successful match for key '{}'", key);
                return true;
            }
        }
        return false;
    }

    public boolean verifyOtp(String rawDestination, String enteredOtp) {
        if (rawDestination == null) return verifyOtpForUser(null, null, enteredOtp);
        if (rawDestination.contains("@")) {
            return verifyOtpForUser(rawDestination, null, enteredOtp);
        } else {
            return verifyOtpForUser(null, rawDestination, enteredOtp);
        }
    }
}
