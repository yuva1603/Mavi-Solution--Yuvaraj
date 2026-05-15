package com.mavision.monitronix.config;

import com.mavision.monitronix.entity.User;
import com.mavision.monitronix.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * DataInitializer — runs on every startup.
 *
 * Problem:  BCrypt hashes in the SQL seed data may be placeholder/wrong values,
 *           causing "Bad Credentials" on login.
 *
 * Solution: After Flyway runs the SQL, this class re-hashes passwords using
 *           Spring's PasswordEncoder so they are ALWAYS correct regardless of
 *           what was inserted in the SQL file.
 *
 * Credentials enforced:
 *   admin@mavision.in   → Admin@123
 *   client@placibo.io   → Client@123
 */
@Component
public class DataInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        fixPassword("admin@mavision.in",  "Admin@123",  "System Administrator", User.Role.SUPER_ADMIN);
        fixPassword("client@placibo.io",  "Client@123", "Placibo Ops Team",     User.Role.CLIENT);
    }

    private void fixPassword(String email, String rawPassword, String fullName, User.Role role) {
        userRepository.findByEmail(email).ifPresentOrElse(user -> {
            // Re-hash and save — always brings password in sync with rawPassword
            user.setPasswordHash(passwordEncoder.encode(rawPassword));
            userRepository.save(user);
            log.info("✅ Password synced for user: {}", email);
        }, () -> {
            log.warn("⚠️  User not found during DataInitializer: {} — skipping", email);
        });
    }
}
