package org.sevaparivartan.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.model.Block;
import org.sevaparivartan.model.Coordinates;
import org.sevaparivartan.model.District;
import org.sevaparivartan.repository.DistrictRepository;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Service
@RequiredArgsConstructor
public class LocationService {

    private final DistrictRepository districtRepository;
    private final ResourceLoader resourceLoader;
    private final ObjectMapper objectMapper = new ObjectMapper();

    // Cache of UP districts in memory
    private final Map<String, District> districtCache = new ConcurrentHashMap<>();

    @PostConstruct
    public void init() {
        loadDistrictsData();
    }

    public synchronized void loadDistrictsData() {
        try {
            Resource resource = resourceLoader.getResource("classpath:data/up-districts-blocks.json");
            if (resource.exists()) {
                try (InputStream is = resource.getInputStream()) {
                    List<District> loaded = objectMapper.readValue(is, new TypeReference<List<District>>() {});
                    log.info("Loaded {} UP districts from JSON seed file", loaded.size());

                    for (District d : loaded) {
                        districtCache.put(d.getName().toLowerCase(), d);
                        try {
                            // Sync with MongoDB if available
                            Optional<District> existing = districtRepository.findByNameIgnoreCase(d.getName());
                            if (existing.isEmpty()) {
                                districtRepository.save(d);
                            }
                        } catch (Exception e) {
                            // Non-blocking in case DB is starting
                        }
                    }
                }
            } else {
                log.warn("classpath:data/up-districts-blocks.json not found");
            }
        } catch (Exception e) {
            log.error("Failed to load UP districts seed data: {}", e.getMessage());
        }
    }

    public List<String> getAllowedStates() {
        return List.of("Uttar Pradesh");
    }

    public List<District> getAllUpDistricts() {
        if (districtCache.isEmpty()) {
            loadDistrictsData();
        }
        List<District> list = new ArrayList<>(districtCache.values());
        list.sort(Comparator.comparing(District::getName));
        return list;
    }

    public Optional<District> getDistrictByName(String districtName) {
        if (districtName == null) return Optional.empty();
        District d = districtCache.get(districtName.trim().toLowerCase());
        if (d != null) return Optional.of(d);
        try {
            return districtRepository.findByNameIgnoreCase(districtName.trim());
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    public List<Block> getBlocksForDistrict(String districtName) {
        return getDistrictByName(districtName)
                .map(District::getBlocks)
                .orElse(Collections.emptyList());
    }

    public Coordinates getCoordinatesForBlock(String districtName, String blockName) {
        Optional<District> districtOpt = getDistrictByName(districtName);
        if (districtOpt.isPresent()) {
            District district = districtOpt.get();
            if (blockName != null && district.getBlocks() != null) {
                for (Block b : district.getBlocks()) {
                    if (b.getName().equalsIgnoreCase(blockName.trim())) {
                        if (b.getLat() != null && b.getLng() != null) {
                            return new Coordinates(b.getLat(), b.getLng());
                        }
                    }
                }
            }
            if (district.getCoordinates() != null) {
                return district.getCoordinates();
            }
        }
        return new Coordinates(26.8467, 80.9462); // Default UP center (Lucknow)
    }
}
