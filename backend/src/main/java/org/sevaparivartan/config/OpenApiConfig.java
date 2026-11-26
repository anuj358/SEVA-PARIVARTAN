package org.sevaparivartan.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI sevaParivartanOpenAPI() {
        final String securitySchemeName = "bearerAuth";

        return new OpenAPI()
                .info(new Info()
                        .title("Seva Parivartan 2.0 API")
                        .description("Official Uttar Pradesh Intra-State Teacher Mutual Transfer Management Portal API")
                        .version("2.0.0")
                        .contact(new Contact()
                                .name("Seva Parivartan Technical Support")
                                .email("support@sevaparivartan.org")
                                .url("https://sevaparivartan.org"))
                        .license(new License()
                                .name("Government of Uttar Pradesh Compatible Protocol")
                                .url("https://up.gov.in")))
                .addSecurityItem(new SecurityRequirement().addList(securitySchemeName))
                .components(new Components()
                        .addSecuritySchemes(securitySchemeName,
                                new SecurityScheme()
                                        .name(securitySchemeName)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")));
    }
}
