package com.mavision.monitronix.dto.request;

import jakarta.validation.constraints.NotBlank;

public class IncidentCreateRequest {
    @NotBlank private String title;
    private String description;
    private String severity = "P3";
    private String affectedService;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
    
    public String getAffectedService() { return affectedService; }
    public void setAffectedService(String affectedService) { this.affectedService = affectedService; }
}
