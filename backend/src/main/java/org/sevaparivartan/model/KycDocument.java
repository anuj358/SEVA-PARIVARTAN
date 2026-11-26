package org.sevaparivartan.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "kyc_documents")
public class KycDocument {

    @Id
    private String id;

    private String userId;
    private String profileId;
    private String teacherName;
    private String district;
    private String block;

    private String documentType; // SERVICE_BOOK, TEACHER_ID, SALARY_SLIP
    private String documentNumber;
    private String fileName;
    private String fileDataUrl; // Base64 or mock storage URL

    @Builder.Default
    private String status = "PENDING"; // PENDING, VERIFIED, REJECTED

    private String verifiedBy;
    private String remarks;

    @Builder.Default
    private Instant uploadedAt = Instant.now();

    private Instant verifiedAt;
}
