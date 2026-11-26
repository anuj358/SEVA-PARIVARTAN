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
@Document(collection = "transfer_requests")
public class TransferRequest {

    @Id
    private String id;

    private String senderUserId;
    private String senderProfileId;
    private String senderName;
    private String senderDistrict;
    private String senderBlock;
    private String senderDesignation;

    private String receiverUserId;
    private String receiverProfileId;
    private String receiverName;
    private String receiverDistrict;
    private String receiverBlock;
    private String receiverDesignation;

    private Double matchScore;
    private Double distanceKm;

    @Builder.Default
    private String status = "PENDING"; // PENDING, ACCEPTED, REJECTED

    private String message;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();
}
