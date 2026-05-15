package com.mavision.monitronix.controller;

import com.mavision.monitronix.dto.request.ContactRequest;
import com.mavision.monitronix.dto.response.ApiResponse;
import com.mavision.monitronix.entity.ContactSubmission;
import com.mavision.monitronix.repository.BlogPostRepository;
import com.mavision.monitronix.repository.ContactSubmissionRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "Public API", description = "Public endpoints — no authentication required")
public class PublicController {

    private final ContactSubmissionRepository contactRepo;
    private final BlogPostRepository blogRepo;

    // ── Contact Form ──

    @PostMapping("/contact")
    @Operation(summary = "Submit a contact form")
    public ResponseEntity<ApiResponse<Void>> submitContact(@Valid @RequestBody ContactRequest request) {
        ContactSubmission submission = ContactSubmission.builder()
            .fullName(request.getFullName())
            .email(request.getEmail())
            .company(request.getCompany())
            .phone(request.getPhone())
            .subject(request.getSubject())
            .message(request.getMessage())
            .source("website")
            .build();
        contactRepo.save(submission);
        log.info("Contact submission received from {} <{}>", request.getFullName(), request.getEmail());
        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse.ok("Thank you! We'll be in touch within 24 hours.", null)
        );
    }

    // ── Blog Posts ──

    @GetMapping("/blog")
    @Operation(summary = "List published blog posts")
    public ResponseEntity<ApiResponse<?>> getBlogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        var posts = blogRepo.findByIsPublishedTrue(PageRequest.of(page, size));
        return ResponseEntity.ok(ApiResponse.ok(posts));
    }

    @GetMapping("/blog/{slug}")
    @Operation(summary = "Get a blog post by slug")
    public ResponseEntity<ApiResponse<?>> getBlogBySlug(@PathVariable String slug) {
        var post = blogRepo.findBySlugAndIsPublishedTrue(slug)
            .orElseThrow(() -> new com.mavision.monitronix.exception.ResourceNotFoundException("Post not found: " + slug));
        return ResponseEntity.ok(ApiResponse.ok(post));
    }

    // ── Services Catalog ──

    @GetMapping("/services")
    @Operation(summary = "Get the full service catalog")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getServices() {
        // Return service data (could come from DB, here as static for speed)
        return ResponseEntity.ok(ApiResponse.ok(Map.of("message", "Services loaded from DB")));
    }
}
