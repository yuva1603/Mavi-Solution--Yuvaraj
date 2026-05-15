package com.mavision.monitronix.repository;

import com.mavision.monitronix.entity.SlaReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SlaReportRepository extends JpaRepository<SlaReport, Long> {

    List<SlaReport> findByTenantIdOrderByReportMonthDesc(Long tenantId);

    Optional<SlaReport> findByTenantIdAndReportMonth(Long tenantId, LocalDate reportMonth);
}
