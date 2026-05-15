package com.mavision.monitronix.repository;

import com.mavision.monitronix.entity.Alert;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {

    Page<Alert> findByTenantIdOrderByFiredAtDesc(Long tenantId, Pageable pageable);

    @Query("SELECT COUNT(a) FROM Alert a WHERE a.tenant.id = :tenantId AND a.resolvedAt IS NULL")
    long countActiveByTenantId(@Param("tenantId") Long tenantId);

    @Query("SELECT COUNT(a) FROM Alert a WHERE a.tenant.id = :tenantId AND a.isAggregated = true")
    long countAggregatedByTenantId(@Param("tenantId") Long tenantId);
}
