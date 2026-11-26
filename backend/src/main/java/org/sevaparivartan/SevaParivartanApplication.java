package org.sevaparivartan;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;

@SpringBootApplication
@EnableMongoRepositories
public class SevaParivartanApplication {

    public static void main(String[] args) {
        SpringApplication.run(SevaParivartanApplication.class, args);
    }
}
