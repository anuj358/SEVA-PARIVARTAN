package org.sevaparivartan.repository;

import org.sevaparivartan.model.TeacherProfile;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeacherProfileRepository extends MongoRepository<TeacherProfile, String> {
    Optional<TeacherProfile> findByUserId(String userId);
    List<TeacherProfile> findByIsActiveForMatchingTrue();
    List<TeacherProfile> findByCurrentPostingDistrict(String district);
    List<TeacherProfile> findByDesiredPostingTargetDistrict(String district);
}
