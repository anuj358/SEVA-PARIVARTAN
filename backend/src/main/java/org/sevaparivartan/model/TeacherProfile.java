package org.sevaparivartan.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "teacher_profiles")
public class TeacherProfile {

    @Id
    private String id;

    @Indexed(unique = true)
    private String userId;

    private String fullName;
    private String designation; // Primary Teacher, Assistant Teacher, Headmaster, Lecturer
    private String cadre;       // Primary, Upper Primary, Secondary, Higher Secondary
    private String employeeId;  // Manav Sampada EHMS Code

    private PostingLocation currentPosting;
    private DesiredPosting desiredPosting;

    private String mobile;
    private String email;
    private String alternateContact;
    private String bio;

    private String kycDocumentUrl;
    private String kycStatus; // PENDING, VERIFIED, REJECTED

    @Builder.Default
    private boolean isActiveForMatching = true;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();
}
