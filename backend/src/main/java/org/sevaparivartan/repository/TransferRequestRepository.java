package org.sevaparivartan.repository;

import org.sevaparivartan.model.TransferRequest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TransferRequestRepository extends MongoRepository<TransferRequest, String> {
    List<TransferRequest> findBySenderUserIdOrReceiverUserId(String senderUserId, String receiverUserId);
    List<TransferRequest> findByReceiverUserIdAndStatus(String receiverUserId, String status);
    Optional<TransferRequest> findBySenderUserIdAndReceiverUserId(String senderUserId, String receiverUserId);
    List<TransferRequest> findBySenderProfileIdOrReceiverProfileId(String senderProfileId, String receiverProfileId);
}
