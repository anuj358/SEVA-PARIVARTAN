package org.sevaparivartan.repository;

import org.sevaparivartan.model.District;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DistrictRepository extends MongoRepository<District, String> {
    Optional<District> findByNameIgnoreCase(String name);
    List<District> findAllByOrderByNameAsc();
}
