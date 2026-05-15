package com.mavision.monitronix.controller;

import com.mavision.monitronix.dto.response.ApiResponse;
import com.mavision.monitronix.dto.response.DashboardStatsResponse;
import com.mavision.monitronix.dto.response.IncidentResponse;
import com.mavision.monitronix.entity.User;
import com.mavision.monitronix.service.IncidentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/portal")
@RequiredArgsConstructor
@Tag(name = "Client Portal", description = "Authenticated portal endpoints")
@SecurityRequirement(name = "Bearer Authentication")
public class PortalController {

    private final IncidentService incidentService;

    // ── Dashboard ──

    @GetMapping("/dashboard/stats")
    @Operation(summary = "Get dashboard KPI stats for the current tenant")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getDashboardStats(
            @AuthenticationPrincipal User user) {
        DashboardStatsResponse stats = incidentService.getDashboardStats(user.getTenant().getId());
        return ResponseEntity.ok(ApiResponse.ok(stats));
    }

    // ── Incidents ──

    @GetMapping("/incidents")
    @Operation(summary = "List all incidents for the current tenant (paginated)")
    public ResponseEntity<ApiResponse<Page<IncidentResponse>>> getIncidents(
            @AuthenticationPrincipal User user,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<IncidentResponse> incidents = incidentService.getIncidents(
            user.getTenant().getId(),
            PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"))
        );
        return ResponseEntity.ok(ApiResponse.ok(incidents));
    }

    @GetMapping("/incidents/{id}")
    @Operation(summary = "Get a specific incident by ID")
    public ResponseEntity<ApiResponse<IncidentResponse>> getIncident(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        IncidentResponse incident = incidentService.getById(id, user.getTenant().getId());
        return ResponseEntity.ok(ApiResponse.ok(incident));
    }

    @PostMapping("/incidents")
    @Operation(summary = "Create a new incident")
    public ResponseEntity<ApiResponse<IncidentResponse>> createIncident(
            @Valid @RequestBody IncidentCreateRequest request,
            @AuthenticationPrincipal User user) {
        IncidentResponse incident = incidentService.createIncident(request, user);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Incident created", incident));
    }

    @PatchMapping("/incidents/{id}")
    @Operation(summary = "Update or resolve an incident")
    public ResponseEntity<ApiResponse<IncidentResponse>> updateIncident(
            @PathVariable Long id,
            @RequestBody IncidentUpdateRequest request,
            @AuthenticationPrincipal User user) {
        IncidentResponse incident = incidentService.updateIncident(id, request, user);
        return ResponseEntity.ok(ApiResponse.ok("Incident updated", incident));
    }
}
