package com.mavision.monitronix.repository;

import com.mavision.monitronix.entity.BlogPost;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    Page<BlogPost> findByIsPublishedTrue(Pageable pageable);
    Optional<BlogPost> findBySlugAndIsPublishedTrue(String slug);
    boolean existsBySlug(String slug);
}
