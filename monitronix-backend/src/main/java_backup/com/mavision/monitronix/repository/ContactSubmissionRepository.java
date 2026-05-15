package com.mavision.monitronix.repository;

import com.mavision.monitronix.entity.ContactSubmission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ContactSubmissionRepository extends JpaRepository<ContactSubmission, Long> {
    Page<ContactSubmission> findByIsReadFalseOrderByCreatedAtDesc(Pageable pageable);
    long countByIsReadFalse();
}
