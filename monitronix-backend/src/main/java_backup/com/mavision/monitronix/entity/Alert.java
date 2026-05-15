package com.mavision.monitronix.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "alerts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column
    private String source;

    @Column(name = "alert_name")
    private String alertName;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    private Severity severity = Severity.WARNING;

    @Column(name = "is_aggregated")
    private Boolean isAggregated = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "root_cause_alert_id")
    private Alert rootCauseAlert;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "incident_id")
    private Incident incident;

    @CreationTimestamp
    @Column(name = "fired_at", updatable = false)
    private LocalDateTime firedAt;

    @Column(name = "resolved_at")
    private LocalDateTime resolvedAt;

    public enum Severity {
        CRITICAL, WARNING, INFO
    }
}
