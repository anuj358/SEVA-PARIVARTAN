package org.sevaparivartan.repository;

import org.sevaparivartan.model.KycDocument;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KycDocumentRepository extends MongoRepository<KycDocument, String> {
    Optional<KycDocument> findByUserId(String userId);
    List<KycDocument> findByStatus(String status);
    List<KycDocument> findAllByOrderByUploadedAtDesc();
}
