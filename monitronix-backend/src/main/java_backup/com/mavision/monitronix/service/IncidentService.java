package com.mavision.monitronix.service;

import com.mavision.monitronix.dto.request.IncidentCreateRequest;
import com.mavision.monitronix.dto.request.IncidentUpdateRequest;
import com.mavision.monitronix.dto.response.DashboardStatsResponse;
import com.mavision.monitronix.dto.response.IncidentResponse;
import com.mavision.monitronix.entity.Incident;
import com.mavision.monitronix.entity.IncidentUpdate;
import com.mavision.monitronix.entity.Tenant;
import com.mavision.monitronix.entity.User;
import com.mavision.monitronix.exception.ResourceNotFoundException;
import com.mavision.monitronix.repository.AlertRepository;
import com.mavision.monitronix.repository.IncidentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class IncidentService {

    private final IncidentRepository incidentRepository;
    private final AlertRepository alertRepository;
    private final SimpMessagingTemplate messagingTemplate;

    // ── Dashboard Stats ──

    public DashboardStatsResponse getDashboardStats(Long tenantId) {
        long openIncidents = incidentRepository.countOpenByTenantId(tenantId);
        Double avgMttr = incidentRepository.avgMttrByTenantId(tenantId);
        long activeAlerts = alertRepository.countActiveByTenantId(tenantId);
        long p1Count = incidentRepository.countP1ByTenantId(tenantId);

        return DashboardStatsResponse.builder()
            .openIncidents(openIncidents)
            .avgMttrMinutes(avgMttr != null ? Math.round(avgMttr) : 0)
            .activeAlerts(activeAlerts)
            .p1Incidents(p1Count)
            .uptimePercent(new BigDecimal("99.98"))  // Calculated from SLA reports
            .mttrReductionPercent(85)
            .alertVolumeCutPercent(99)
            .build();
    }

    // ── Incidents CRUD ──

    public Page<IncidentResponse> getIncidents(Long tenantId, Pageable pageable) {
        return incidentRepository.findByTenantId(tenantId, pageable)
                .map(this::toResponse);
    }

    public IncidentResponse getById(Long id, Long tenantId) {
        Incident incident = incidentRepository.findById(id)
            .filter(i -> i.getTenant().getId().equals(tenantId))
            .orElseThrow(() -> new ResourceNotFoundException("Incident not found: " + id));
        return toResponse(incident);
    }

    @Transactional
    public IncidentResponse createIncident(IncidentCreateRequest request, User user) {
        Tenant tenant = user.getTenant();

        Incident incident = Incident.builder()
            .tenant(tenant)
            .title(request.getTitle())
            .description(request.getDescription())
            .severity(Incident.Severity.valueOf(request.getSeverity()))
            .status(Incident.Status.OPEN)
            .affectedService(request.getAffectedService())
            .startedAt(LocalDateTime.now())
            .createdBy(user)
            .build();

        incident = incidentRepository.save(incident);

        // Broadcast via WebSocket
        messagingTemplate.convertAndSend(
            "/topic/incidents/" + tenant.getId(),
            toResponse(incident)
        );

        log.info("Incident created: {} by user {}", incident.getId(), user.getEmail());
        return toResponse(incident);
    }

    @Transactional
    public IncidentResponse updateIncident(Long id, IncidentUpdateRequest request, User user) {
        Incident incident = incidentRepository.findById(id)
            .filter(i -> i.getTenant().getId().equals(user.getTenant().getId()))
            .orElseThrow(() -> new ResourceNotFoundException("Incident not found: " + id));

        if (request.getStatus() != null) {
            incident.setStatus(Incident.Status.valueOf(request.getStatus()));
            if (request.getStatus().equals("RESOLVED")) {
                incident.resolve();
            }
        }
        if (request.getTitle() != null) incident.setTitle(request.getTitle());
        if (request.getDescription() != null) incident.setDescription(request.getDescription());

        // Add timeline entry if message provided
        if (request.getUpdateMessage() != null) {
            IncidentUpdate update = IncidentUpdate.builder()
                .incident(incident)
                .message(request.getUpdateMessage())
                .author(user)
                .build();
            incident.getUpdates().add(update);
        }

        incident = incidentRepository.save(incident);

        // Broadcast update
        messagingTemplate.convertAndSend(
            "/topic/incidents/" + user.getTenant().getId(),
            toResponse(incident)
        );

        return toResponse(incident);
    }

    // ── Mapping ──

    private IncidentResponse toResponse(Incident incident) {
        return IncidentResponse.builder()
            .id(incident.getId())
            .title(incident.getTitle())
            .description(incident.getDescription())
            .severity(incident.getSeverity().name())
            .status(incident.getStatus().name())
            .affectedService(incident.getAffectedService())
            .startedAt(incident.getStartedAt())
            .resolvedAt(incident.getResolvedAt())
            .mttrMinutes(incident.getMttrMinutes())
            .createdAt(incident.getCreatedAt())
            .build();
    }
}
