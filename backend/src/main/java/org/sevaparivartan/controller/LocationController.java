package org.sevaparivartan.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.sevaparivartan.dto.ApiResponse;
import org.sevaparivartan.model.Block;
import org.sevaparivartan.model.District;
import org.sevaparivartan.service.LocationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
@Tag(name = "UP Locations Hierarchy", description = "Endpoints for locked Uttar Pradesh state hierarchy, 75 districts, and administrative blocks")
public class LocationController {

    private final LocationService locationService;

    @GetMapping("/states")
    @Operation(summary = "Get allowed states (Locked strictly to Uttar Pradesh)")
    public ResponseEntity<ApiResponse<List<String>>> getStates() {
        return ResponseEntity.ok(ApiResponse.ok(locationService.getAllowedStates()));
    }

    @GetMapping("/up/districts")
    @Operation(summary = "Get all 75 Uttar Pradesh official districts")
    public ResponseEntity<ApiResponse<List<District>>> getDistricts() {
        return ResponseEntity.ok(ApiResponse.ok(locationService.getAllUpDistricts()));
    }

    @GetMapping("/up/districts/{districtName}/blocks")
    @Operation(summary = "Get authentic cascading administrative blocks for a given UP district")
    public ResponseEntity<ApiResponse<List<Block>>> getBlocksForDistrict(@PathVariable String districtName) {
        List<Block> blocks = locationService.getBlocksForDistrict(districtName);
        return ResponseEntity.ok(ApiResponse.ok(blocks));
    }
}
