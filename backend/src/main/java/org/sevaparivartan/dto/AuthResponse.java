package org.sevaparivartan.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.sevaparivartan.model.Role;
import org.sevaparivartan.model.TeacherProfile;

import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String refreshToken;
    @Builder.Default
    private String tokenType = "Bearer";
    private String userId;
    private String email;
    private String mobile;
    private String fullName;
    private Set<Role> roles;
    private boolean isVerified;
    private String kycStatus;
    private TeacherProfile profile;
}
