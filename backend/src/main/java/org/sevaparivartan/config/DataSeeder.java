package org.sevaparivartan.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.sevaparivartan.model.*;
import org.sevaparivartan.repository.DistrictRepository;
import org.sevaparivartan.repository.TeacherProfileRepository;
import org.sevaparivartan.repository.UserRepository;
import org.sevaparivartan.service.LocationService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Set;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final TeacherProfileRepository profileRepository;
    private final DistrictRepository districtRepository;
    private final LocationService locationService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        try {
            log.info(">> [DATA SEEDER] Initializing UP Districts and demo teachers...");
            locationService.loadDistrictsData();
            seedAdminUser();
            seedDemoTeachers();
            log.info(">> [DATA SEEDER] Data seeding completed successfully.");
        } catch (Exception e) {
            log.warn(">> [DATA SEEDER] Startup seeding non-critical notice: {}", e.getMessage());
        }
    }

    private void seedAdminUser() {
        String adminEmail = "admin@sevaparivartan.org";
        if (!userRepository.existsByEmailIgnoreCase(adminEmail)) {
            User admin = User.builder()
                    .email(adminEmail)
                    .mobile("9999999999")
                    .passwordHash(passwordEncoder.encode("admin123"))
                    .roles(Set.of(Role.ROLE_ADMIN, Role.ROLE_USER))
                    .isVerified(true)
                    .kycStatus("VERIFIED")
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            admin = userRepository.save(admin);

            TeacherProfile adminProfile = TeacherProfile.builder()
                    .userId(admin.getId())
                    .fullName("Seva Parivartan Administrator")
                    .designation("Senior Education Officer")
                    .cadre("Administration")
                    .employeeId("UP-ADMIN-001")
                    .email(adminEmail)
                    .mobile("9999999999")
                    .currentPosting(PostingLocation.builder()
                            .state("Uttar Pradesh")
                            .district("Lucknow")
                            .block("Chinhat")
                            .schoolName("Directorate of Basic Education")
                            .schoolAddress("Nishatganj, Lucknow")
                            .coordinates(new Coordinates(26.8467, 80.9462))
                            .build())
                    .desiredPosting(DesiredPosting.builder()
                            .state("Uttar Pradesh")
                            .targetDistrict("Lucknow")
                            .preferredBlock("Chinhat")
                            .coordinates(new Coordinates(26.8467, 80.9462))
                            .build())
                    .kycStatus("VERIFIED")
                    .isActiveForMatching(false)
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            profileRepository.save(adminProfile);
            log.info(">> [DATA SEEDER] Seeded default Admin user: {} / admin123", adminEmail);
        }
    }

    private void seedDemoTeachers() {
        // Teacher 1: Ramesh Sharma (Agra / Achhnera -> Mathura / Farah)
        createTeacherIfNotExists(
                "Ramesh Sharma",
                "ramesh.sharma@sevaparivartan.org",
                "9876543210",
                "Teacher@123",
                "Primary Teacher",
                "Primary",
                "UP-EHMS-84210",
                "Agra", "Achhnera", "Primary School Achhnera No. 1", "Achhnera Village, Agra",
                new Coordinates(27.1812, 77.7619),
                "Mathura", "Farah",
                new Coordinates(27.3214, 77.7612),
                "Looking for mutual transfer from Agra (Achhnera) to Mathura near Farah or refinery area."
        );

        // Teacher 2: Pooja Gupta (Mathura / Farah -> Agra / Achhnera) - Exact 100% Reciprocal match with Ramesh
        createTeacherIfNotExists(
                "Pooja Gupta",
                "pooja.gupta@sevaparivartan.org",
                "9876543211",
                "Teacher@123",
                "Primary Teacher",
                "Primary",
                "UP-EHMS-84211",
                "Mathura", "Farah", "Prathmik Vidyalaya Farah Kanya", "Near Farah Junction, Mathura",
                new Coordinates(27.3214, 77.7612),
                "Agra", "Achhnera",
                new Coordinates(27.1812, 77.7619),
                "Seeking transfer to Agra (Achhnera or Bichpuri) due to family residence."
        );

        // Teacher 3: Amit Verma (Lucknow / Chinhat -> Kanpur Nagar / Kalyanpur)
        createTeacherIfNotExists(
                "Amit Verma",
                "amit.verma@sevaparivartan.org",
                "9876543212",
                "Teacher@123",
                "Assistant Teacher",
                "Upper Primary",
                "UP-EHMS-73190",
                "Lucknow", "Chinhat", "Upper Primary School Chinhat", "Chinhat Block, Lucknow",
                new Coordinates(26.8812, 81.0512),
                "Kanpur Nagar", "Kalyanpur",
                new Coordinates(26.5112, 80.2514),
                "Assistant teacher seeking mutual exchange from Lucknow to Kanpur Nagar."
        );

        // Teacher 4: Sunita Devi (Kanpur Nagar / Kalyanpur -> Lucknow / Chinhat) - Exact 100% match with Amit
        createTeacherIfNotExists(
                "Sunita Devi",
                "sunita.devi@sevaparivartan.org",
                "9876543213",
                "Teacher@123",
                "Assistant Teacher",
                "Upper Primary",
                "UP-EHMS-73191",
                "Kanpur Nagar", "Kalyanpur", "Kanya Junior High School Kalyanpur", "Kalyanpur, Kanpur",
                new Coordinates(26.5112, 80.2514),
                "Lucknow", "Chinhat",
                new Coordinates(26.8812, 81.0512),
                "Transfer request to Lucknow district for personal convenience."
        );

        // Teacher 5: Vikram Singh (Varanasi / Kashi Vidyapeeth -> Prayagraj / Phulpur)
        createTeacherIfNotExists(
                "Vikram Singh",
                "vikram.singh@sevaparivartan.org",
                "9876543214",
                "Teacher@123",
                "Headmaster",
                "Primary",
                "UP-EHMS-61023",
                "Varanasi", "Kashi Vidyapeeth", "Primary Vidyalaya Manduadih", "Kashi Vidyapeeth Block, Varanasi",
                new Coordinates(25.3176, 82.9739),
                "Prayagraj", "Phulpur",
                new Coordinates(25.5512, 82.0812),
                "Headmaster requesting mutual transfer to Prayagraj."
        );

        // Teacher 6: Meena Yadav (Prayagraj / Phulpur -> Varanasi / Kashi Vidyapeeth)
        createTeacherIfNotExists(
                "Meena Yadav",
                "meena.yadav@sevaparivartan.org",
                "9876543215",
                "Teacher@123",
                "Headmaster",
                "Primary",
                "UP-EHMS-61024",
                "Prayagraj", "Phulpur", "Primary School Phulpur Main", "Phulpur, Prayagraj",
                new Coordinates(25.5512, 82.0812),
                "Varanasi", "Kashi Vidyapeeth",
                new Coordinates(25.3176, 82.9739),
                "Mutual transfer candidate seeking posting in Varanasi district."
        );
    }

    private void createTeacherIfNotExists(
            String fullName,
            String email,
            String mobile,
            String password,
            String designation,
            String cadre,
            String employeeId,
            String curDistrict,
            String curBlock,
            String curSchoolName,
            String curSchoolAddress,
            Coordinates curCoord,
            String desDistrict,
            String desBlock,
            Coordinates desCoord,
            String bio) {

        if (!userRepository.existsByEmailIgnoreCase(email)) {
            User user = User.builder()
                    .email(email)
                    .mobile(mobile)
                    .passwordHash(passwordEncoder.encode(password))
                    .roles(Set.of(Role.ROLE_USER))
                    .isVerified(true)
                    .kycStatus("VERIFIED")
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            user = userRepository.save(user);

            TeacherProfile profile = TeacherProfile.builder()
                    .userId(user.getId())
                    .fullName(fullName)
                    .designation(designation)
                    .cadre(cadre)
                    .employeeId(employeeId)
                    .email(email)
                    .mobile(mobile)
                    .alternateContact(mobile)
                    .currentPosting(PostingLocation.builder()
                            .state("Uttar Pradesh")
                            .district(curDistrict)
                            .block(curBlock)
                            .schoolName(curSchoolName)
                            .schoolAddress(curSchoolAddress)
                            .coordinates(curCoord)
                            .build())
                    .desiredPosting(DesiredPosting.builder()
                            .state("Uttar Pradesh")
                            .targetDistrict(desDistrict)
                            .preferredBlock(desBlock)
                            .coordinates(desCoord)
                            .build())
                    .bio(bio)
                    .kycStatus("VERIFIED")
                    .isActiveForMatching(true)
                    .createdAt(Instant.now())
                    .updatedAt(Instant.now())
                    .build();

            profileRepository.save(profile);
            log.info(">> [DATA SEEDER] Created demo teacher: {} ({}) in {} -> desiring {}",
                    fullName, email, curDistrict, desDistrict);
        }
    }
}
