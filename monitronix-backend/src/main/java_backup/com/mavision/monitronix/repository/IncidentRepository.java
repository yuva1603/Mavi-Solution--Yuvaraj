package com.mavision.monitronix.repository;

import com.mavision.monitronix.entity.Incident;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IncidentRepository extends JpaRepository<Incident, Long> {

    Page<Incident> findByTenantId(Long tenantId, Pageable pageable);

    List<Incident> findByTenantIdAndStatus(Long tenantId, Incident.Status status);

    @Query("SELECT COUNT(i) FROM Incident i WHERE i.tenant.id = :tenantId AND i.status != 'RESOLVED'")
    long countOpenByTenantId(@Param("tenantId") Long tenantId);

    @Query("SELECT AVG(i.mttrMinutes) FROM Incident i WHERE i.tenant.id = :tenantId AND i.mttrMinutes IS NOT NULL")
    Double avgMttrByTenantId(@Param("tenantId") Long tenantId);

    @Query("SELECT COUNT(i) FROM Incident i WHERE i.tenant.id = :tenantId AND i.severity = 'P1'")
    long countP1ByTenantId(@Param("tenantId") Long tenantId);
}
