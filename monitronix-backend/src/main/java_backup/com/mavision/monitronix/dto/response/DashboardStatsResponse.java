package com.mavision.monitronix.dto.response;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data @Builder
public class DashboardStatsResponse {
    private long openIncidents;
    private long avgMttrMinutes;
    private long activeAlerts;
    private long p1Incidents;
    private BigDecimal uptimePercent;
    private int mttrReductionPercent;
    private int alertVolumeCutPercent;
}
