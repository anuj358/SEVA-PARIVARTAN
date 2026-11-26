package org.sevaparivartan.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "districts")
public class District {

    @Id
    private String id;
    private String name;
    private String code;
    private String division;
    private Coordinates coordinates;

    @Builder.Default
    private List<Block> blocks = new ArrayList<>();
}
