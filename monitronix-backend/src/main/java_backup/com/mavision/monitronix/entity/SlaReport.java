package com.mavision.monitronix.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "sla_reports")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SlaReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "report_month", nullable = false)
    private LocalDate reportMonth;

    @Column(name = "uptime_percent", precision = 6, scale = 4)
    private BigDecimal uptimePercent;

    @Column(name = "total_incidents")
    private Integer totalIncidents = 0;

    @Column(name = "p1_count")
    private Integer p1Count = 0;

    @Column(name = "p2_count")
    private Integer p2Count = 0;

    @Column(name = "avg_mttr_minutes")
    private Integer avgMttrMinutes = 0;

    @Column(name = "alert_volume")
    private Integer alertVolume = 0;

    @Column(name = "aggregated_alerts")
    private Integer aggregatedAlerts = 0;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
