package com.mavision.monitronix.controller;

import com.mavision.monitronix.dto.request.ClientOnboardingRequest;
import com.mavision.monitronix.dto.response.ApiResponse;
import com.mavision.monitronix.entity.Tenant;
import com.mavision.monitronix.entity.User;
import com.mavision.monitronix.repository.TenantRepository;
import com.mavision.monitronix.repository.UserRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@Tag(name = "Admin Portal", description = "Endpoints for SUPER_ADMIN users")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminController {

    private final TenantRepository tenantRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminController(TenantRepository tenantRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.tenantRepository = tenantRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/clients")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Transactional
    @Operation(summary = "Onboard a new client (Tenant + User credential)")
    public ResponseEntity<ApiResponse<Map<String, Object>>> onboardClient(@Valid @RequestBody ClientOnboardingRequest request) {
        
        // 1. Check if email already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.error("Email is already in use"));
        }

        // 2. Create Tenant
        Tenant tenant = new Tenant();
        tenant.setCompanyName(request.getCompanyName());
        tenant.setContactEmail(request.getEmail());
        tenant.setIndustry(request.getIndustry());
        try {
            tenant.setPlan(Tenant.Plan.valueOf(request.getPlan().toUpperCase()));
        } catch (Exception e) {
            tenant.setPlan(Tenant.Plan.STARTER);
        }
        tenant = tenantRepository.save(tenant);

        // 3. Create initial User for Tenant
        User user = new User();
        user.setTenant(tenant);
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setFullName(request.getFullName());
        user.setRole(User.Role.CLIENT);
        userRepository.save(user);

        // Build Response
        Map<String, Object> responseData = new HashMap<>();
        responseData.put("tenantId", tenant.getId());
        responseData.put("companyName", tenant.getCompanyName());
        responseData.put("adminEmail", user.getEmail());
        responseData.put("plan", tenant.getPlan());
        responseData.put("servicesChosen", request.getServicesChosen());
        responseData.put("limit", request.getLimit());
        responseData.put("subscriptionDetails", request.getSubscriptionDetails());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Client successfully onboarded", responseData));
    }

    @GetMapping("/clients")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Operation(summary = "Get all clients")
    public ResponseEntity<ApiResponse<List<Tenant>>> getAllClients() {
        return ResponseEntity.ok(ApiResponse.ok("Clients fetched", tenantRepository.findAll()));
    }

    @PutMapping("/clients/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Transactional
    @Operation(summary = "Update client details")
    public ResponseEntity<ApiResponse<Tenant>> updateClient(@PathVariable Long id, @RequestBody ClientOnboardingRequest request) {
        Tenant tenant = tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found"));

        // If email is changing, check if new email is already in use by another user
        if (!tenant.getContactEmail().equals(request.getEmail())) {
            if (userRepository.findByEmail(request.getEmail()).isPresent()) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(ApiResponse.error("New email is already in use"));
            }
        }

        tenant.setCompanyName(request.getCompanyName());
        String oldEmail = tenant.getContactEmail();
        tenant.setContactEmail(request.getEmail());
        tenant.setIndustry(request.getIndustry());
        try {
            tenant.setPlan(Tenant.Plan.valueOf(request.getPlan().toUpperCase()));
        } catch (Exception e) {
            // ignore invalid plan
        }

        // Update the associated User
        userRepository.findByEmail(oldEmail).ifPresent(user -> {
            user.setFullName(request.getFullName());
            user.setEmail(request.getEmail());
            if (request.getPassword() != null && !request.getPassword().isBlank()) {
                user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
            }
            userRepository.save(user);
        });

        return ResponseEntity.ok(ApiResponse.ok("Client updated", tenantRepository.save(tenant)));
    }

    @DeleteMapping("/clients/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Transactional
    @Operation(summary = "Delete a client")
    public ResponseEntity<ApiResponse<Void>> deleteClient(@PathVariable Long id) {
        tenantRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok("Client deleted successfully", null));
    }
}
