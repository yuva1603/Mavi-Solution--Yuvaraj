package com.mavision.monitronix.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import java.util.List;

public class ClientOnboardingRequest {
    @NotBlank(message = "Company name is required")
    private String companyName;
    
    @NotBlank(message = "Contact email is required")
    @Email(message = "Valid email is required")
    private String email;
    
    @NotBlank(message = "Password is required")
    private String password;
    
    @NotBlank(message = "Full name is required")
    private String fullName;
    
    private String plan; // STARTER, GROWTH, ENTERPRISE
    private String industry;
    
    // Additional requested fields
    private List<String> servicesChosen;
    private Integer limit; // E.g. user limit or API rate limit
    private String subscriptionDetails;

    // Getters and Setters
    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getPlan() { return plan; }
    public void setPlan(String plan) { this.plan = plan; }

    public String getIndustry() { return industry; }
    public void setIndustry(String industry) { this.industry = industry; }

    public List<String> getServicesChosen() { return servicesChosen; }
    public void setServicesChosen(List<String> servicesChosen) { this.servicesChosen = servicesChosen; }

    public Integer getLimit() { return limit; }
    public void setLimit(Integer limit) { this.limit = limit; }

    public String getSubscriptionDetails() { return subscriptionDetails; }
    public void setSubscriptionDetails(String subscriptionDetails) { this.subscriptionDetails = subscriptionDetails; }
}
