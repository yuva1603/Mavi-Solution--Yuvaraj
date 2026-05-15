-- ═══════════════════════════════════════════════════════════════════
-- MONITRONIX DATABASE — STANDALONE SETUP SCRIPT
-- Mavi Solution Pvt. Ltd.
--
-- HOW TO RUN:
--   Option A (MySQL CLI):
--     mysql -u root -p < monitronix_setup.sql
--
--   Option B (MySQL Workbench):
--     File → Open SQL Script → select this file → Execute (⚡)
--
--   Option C (STS / Spring Boot):
--     Flyway automatically runs V1__init_schema.sql on startup.
--     This file is for manual setup / inspection only.
--
-- CONNECTION SETTINGS (matches application.yml):
--   Host:     localhost
--   Port:     3306
--   Database: monitronix_db
--   Username: root
--   Password: root   ← change this to match your MySQL password
-- ═══════════════════════════════════════════════════════════════════

-- ── 1. CREATE & SELECT DATABASE ──────────────────────────────────
CREATE DATABASE IF NOT EXISTS monitronix_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE monitronix_db;

-- ── 2. DROP EXISTING TABLES (safe re-run) ────────────────────────
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS contact_submissions;
DROP TABLE IF EXISTS careers;
DROP TABLE IF EXISTS case_studies;
DROP TABLE IF EXISTS blog_posts;
DROP TABLE IF EXISTS sla_reports;
DROP TABLE IF EXISTS alerts;
DROP TABLE IF EXISTS incident_updates;
DROP TABLE IF EXISTS incidents;
DROP TABLE IF EXISTS subscriptions;
DROP TABLE IF EXISTS service_catalog;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS tenants;
DROP TABLE IF EXISTS flyway_schema_history;
SET FOREIGN_KEY_CHECKS = 1;

-- ── 3. CREATE TABLES ─────────────────────────────────────────────

-- TENANTS (companies / clients)
CREATE TABLE tenants (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name  VARCHAR(255) NOT NULL,
    plan          ENUM('STARTER','GROWTH','ENTERPRISE') DEFAULT 'STARTER',
    is_active     BOOLEAN DEFAULT TRUE,
    contact_email VARCHAR(255),
    industry      VARCHAR(100),
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- USERS
CREATE TABLE users (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id     BIGINT,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name     VARCHAR(255),
    role          ENUM('SUPER_ADMIN','ADMIN','CLIENT','VIEWER') DEFAULT 'CLIENT',
    is_active     BOOLEAN DEFAULT TRUE,
    last_login    TIMESTAMP NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- SERVICE CATALOG
CREATE TABLE service_catalog (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    name        VARCHAR(255) NOT NULL,
    description TEXT,
    icon        VARCHAR(50),
    category    VARCHAR(100),
    is_active   BOOLEAN DEFAULT TRUE,
    sort_order  INT DEFAULT 0
) ENGINE=InnoDB;

-- SUBSCRIPTIONS
CREATE TABLE subscriptions (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id   BIGINT NOT NULL,
    service_id  BIGINT NOT NULL,
    status      ENUM('ACTIVE','SUSPENDED','EXPIRED') DEFAULT 'ACTIVE',
    start_date  DATE,
    end_date    DATE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES service_catalog(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- INCIDENTS
CREATE TABLE incidents (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id        BIGINT NOT NULL,
    title            VARCHAR(500) NOT NULL,
    description      TEXT,
    severity         ENUM('P1','P2','P3','P4') DEFAULT 'P3',
    status           ENUM('OPEN','INVESTIGATING','MITIGATED','RESOLVED') DEFAULT 'OPEN',
    affected_service VARCHAR(255),
    started_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at      TIMESTAMP NULL,
    mttr_minutes     INT,
    created_by       BIGINT,
    created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id)  REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- INCIDENT UPDATES (timeline entries)
CREATE TABLE incident_updates (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    incident_id BIGINT NOT NULL,
    message     TEXT NOT NULL,
    author_id   BIGINT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id)   REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ALERTS
CREATE TABLE alerts (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id           BIGINT NOT NULL,
    source              VARCHAR(100),
    alert_name          VARCHAR(255),
    message             TEXT,
    severity            ENUM('CRITICAL','WARNING','INFO') DEFAULT 'WARNING',
    is_aggregated       BOOLEAN DEFAULT FALSE,
    root_cause_alert_id BIGINT NULL,
    incident_id         BIGINT NULL,
    fired_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at         TIMESTAMP NULL,
    FOREIGN KEY (tenant_id)           REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (root_cause_alert_id) REFERENCES alerts(id) ON DELETE SET NULL,
    FOREIGN KEY (incident_id)         REFERENCES incidents(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- SLA REPORTS
CREATE TABLE sla_reports (
    id                BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id         BIGINT NOT NULL,
    report_month      DATE NOT NULL COMMENT 'First day of the month',
    uptime_percent    DECIMAL(6,4),
    total_incidents   INT DEFAULT 0,
    p1_count          INT DEFAULT 0,
    p2_count          INT DEFAULT 0,
    avg_mttr_minutes  INT DEFAULT 0,
    alert_volume      INT DEFAULT 0,
    aggregated_alerts INT DEFAULT 0,
    created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_tenant_month (tenant_id, report_month),
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- BLOG POSTS
CREATE TABLE blog_posts (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug         VARCHAR(255) NOT NULL UNIQUE,
    title        VARCHAR(500) NOT NULL,
    excerpt      TEXT,
    content      LONGTEXT,
    cover_image  VARCHAR(500),
    author_id    BIGINT,
    tags         JSON,
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- CASE STUDIES
CREATE TABLE case_studies (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug         VARCHAR(255) NOT NULL UNIQUE,
    client_name  VARCHAR(255) NOT NULL,
    industry     VARCHAR(100),
    challenge    TEXT,
    solution     TEXT,
    before_text  TEXT,
    after_text   TEXT,
    metrics_json JSON,
    tools_used   JSON,
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- CAREERS
CREATE TABLE careers (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(255) NOT NULL,
    department   VARCHAR(100),
    location     VARCHAR(255),
    type         ENUM('FULLTIME','CONTRACT','REMOTE','HYBRID') DEFAULT 'FULLTIME',
    description  TEXT,
    requirements TEXT,
    is_active    BOOLEAN DEFAULT TRUE,
    posted_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- CONTACT SUBMISSIONS
CREATE TABLE contact_submissions (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name  VARCHAR(255) NOT NULL,
    email      VARCHAR(255) NOT NULL,
    company    VARCHAR(255),
    phone      VARCHAR(50),
    subject    VARCHAR(255),
    message    TEXT,
    source     VARCHAR(100) DEFAULT 'website',
    is_read    BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ── 4. SEED DATA ─────────────────────────────────────────────────

-- Admin Tenant
INSERT INTO tenants (company_name, plan, contact_email, industry)
VALUES ('Mavi Solution Pvt. Ltd.', 'ENTERPRISE', 'admin@mavision.in', 'SRE/DevOps');

-- Super Admin User
-- Password: Admin@123  (BCrypt hashed, strength 12)
INSERT INTO users (tenant_id, email, password_hash, full_name, role)
VALUES (1, 'admin@mavision.in',
        '$2b$10$b0VpHtIlAJBaKn4yWDfSR.52rYmalYzj8LjYXZxO8hPdPNOlECRlW',
        'System Administrator', 'SUPER_ADMIN');

-- Service Catalog
INSERT INTO service_catalog (slug, name, description, icon, category, sort_order) VALUES
('sre-as-a-service',       'SRE as a Service',            '24/7 on-call, incident mgmt, RCA',                              '🛡️', 'Core SRE',   1),
('monitoring-observability','Monitoring & Observability',   'Grafana, Prometheus, Datadog — full-stack observability',       '📡', 'Monitoring', 2),
('devops-automation',       'DevOps Automation',           'CI/CD, Terraform, Ansible, IaC at scale',                       '🔧', 'Automation', 3),
('cloudops',                'CloudOps',                    'Cost optimization, auto-scaling, multi-region on AWS/Azure/GCP', '☁️', 'Cloud',      4),
('performance-engineering', 'Performance Engineering',     'Load testing, APM, capacity planning',                          '🚀', 'Performance',5),
('web-hosting-smb',         'Web Hosting for SMBs',        'Managed hosting — SSL, CDN, DDoS Shield',                       '🏗️', 'Hosting',    6),
('offshore-dev-center',     'Offshore Dev Center',         'Full-stack Agile squads — DevOps-native engineers',             '👥', 'ODC',        7);

-- Demo Client Tenant
INSERT INTO tenants (company_name, plan, contact_email, industry)
VALUES ('Placibo Technologies', 'GROWTH', 'ops@placibo.io', 'SaaS/Fintech');

-- Demo Client User
-- Password: Client@123
INSERT INTO users (tenant_id, email, password_hash, full_name, role)
VALUES (2, 'client@placibo.io',
        '$2b$10$WWDmu.lnSl45Myl4TDdDm.duKm8ULV7Ldn.001qyOzJ7rbBgNxFi2',
        'Placibo Ops Team', 'CLIENT');

-- Demo Subscriptions for Placibo
INSERT INTO subscriptions (tenant_id, service_id, status, start_date, end_date) VALUES
(2, 1, 'ACTIVE', '2026-01-01', '2026-12-31'),
(2, 2, 'ACTIVE', '2026-01-01', '2026-12-31'),
(2, 3, 'ACTIVE', '2026-01-01', '2026-12-31');

-- Demo Incidents
INSERT INTO incidents (tenant_id, title, severity, status, affected_service, started_at, resolved_at, mttr_minutes, created_by)
VALUES
(2, 'Database connection pool exhausted', 'P1', 'RESOLVED', 'PostgreSQL Primary', '2026-05-10 02:14:00', '2026-05-10 02:26:00', 12, 2),
(2, 'API Gateway 5xx spike — 23% error rate', 'P2', 'RESOLVED', 'API Gateway', '2026-05-11 14:32:00', '2026-05-11 15:01:00', 29, 2),
(2, 'Disk I/O saturation on node prod-03', 'P3', 'OPEN', 'Kubernetes Node', '2026-05-14 09:11:00', NULL, NULL, 2);

-- Demo Alerts (aggregated)
INSERT INTO alerts (tenant_id, source, alert_name, message, severity, is_aggregated, incident_id, fired_at, resolved_at)
VALUES
(2, 'Prometheus', 'DB_CONN_POOL_HIGH', 'Connection pool utilization > 95%', 'CRITICAL', FALSE, 1, '2026-05-10 02:14:00', '2026-05-10 02:26:00'),
(2, 'Grafana',    'DB_LATENCY_SPIKE',  'Query latency P99 > 2000ms',         'CRITICAL', TRUE,  1, '2026-05-10 02:14:05', '2026-05-10 02:26:00'),
(2, 'Datadog',    'API_5XX_RATE',      'HTTP 5xx rate exceeded threshold',   'WARNING',  FALSE, 2, '2026-05-11 14:32:00', '2026-05-11 15:01:00');

-- Demo SLA Reports
INSERT INTO sla_reports (tenant_id, report_month, uptime_percent, total_incidents, p1_count, p2_count, avg_mttr_minutes, alert_volume, aggregated_alerts)
VALUES
(2, '2026-01-01', 99.99, 1, 0, 1, 18, 420, 416),
(2, '2026-02-01', 99.98, 2, 1, 1, 22, 511, 508),
(2, '2026-03-01', 100.00, 0, 0, 0, 0, 203, 202),
(2, '2026-04-01', 99.97, 3, 1, 2, 31, 630, 625),
(2, '2026-05-01', 99.95, 3, 1, 1, 21, 320, 318);

-- Demo Blog Posts
INSERT INTO blog_posts (slug, title, excerpt, is_published, published_at, author_id, tags)
VALUES
('how-we-cut-mttr-by-85-percent',
 'How We Cut MTTR by 85% Using AI Alert Aggregation',
 'A deep dive into the Monitronix Intelligence Layer and how smart alert grouping transformed incident response for our clients.',
 TRUE, '2026-04-10 09:00:00', 1, '["SRE","AI","MTTR","Monitoring"]'),
('terraform-best-practices-2026',
 'Terraform Best Practices for Production Infrastructure in 2026',
 'Lessons learned from managing 50+ production environments with Terraform — module structure, state management, and drift detection.',
 TRUE, '2026-04-22 09:00:00', 1, '["Terraform","IaC","DevOps","CloudOps"]'),
('sre-vs-devops-whats-the-difference',
 'SRE vs DevOps: What''s the Real Difference?',
 'Many teams use these terms interchangeably. Here''s why they''re distinct disciplines — and why you might need both.',
 TRUE, '2026-05-05 09:00:00', 1, '["SRE","DevOps","Engineering","Culture"]');

-- Demo Case Study
INSERT INTO case_studies (slug, client_name, industry, challenge, solution, before_text, after_text, metrics_json, is_published, published_at)
VALUES
('placibo-alert-storm-resolution',
 'Placibo Technologies',
 'SaaS / Fintech',
 'Placibo was receiving 450+ simultaneous alerts during any infrastructure event, making triage impossible and MTTR extremely high.',
 'We deployed the Monitronix AI Aggregation Layer — grouping correlated alerts into single root-cause incidents, with automated runbooks for the top 20 failure patterns.',
 'Engineers received 450 alerts per incident. MTTR averaged 4+ hours. On-call burnout was critical. CEO received daily alert flood emails.',
 '1 clean incident notification per event. MTTR dropped to under 30 minutes. Engineers sleep through nights. Zero customer-facing impact on 3 of the last 4 incidents.',
 '{"mttr_reduction_pct": 85, "alert_volume_cut_pct": 99, "uptime_percent": 99.98, "onboarding_days": 4}',
 TRUE, '2026-04-15 09:00:00');

-- ── 5. VERIFY ────────────────────────────────────────────────────
SELECT 'Setup complete!' AS status;
SELECT TABLE_NAME, TABLE_ROWS
FROM information_schema.TABLES
WHERE TABLE_SCHEMA = 'monitronix_db'
ORDER BY TABLE_NAME;
