package com.mavision.monitronix.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data @Builder
public class IncidentResponse {
    private Long id;
    private String title;
    private String description;
    private String severity;
    private String status;
    private String affectedService;
    private LocalDateTime startedAt;
    private LocalDateTime resolvedAt;
    private Integer mttrMinutes;
    private LocalDateTime createdAt;
}
