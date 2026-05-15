-- ═══════════════════════════════════════════════════════════════════
-- Monitronix DB — Flyway Migration V1
-- Mavi Solution Pvt. Ltd.
-- ═══════════════════════════════════════════════════════════════════

-- ── TENANTS (Companies / Clients) ──
CREATE TABLE tenants (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    plan         ENUM('STARTER', 'GROWTH', 'ENTERPRISE') DEFAULT 'STARTER',
    is_active    BOOLEAN DEFAULT TRUE,
    contact_email VARCHAR(255),
    industry     VARCHAR(100),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ── USERS ──
CREATE TABLE users (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id    BIGINT,
    email        VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name    VARCHAR(255),
    role         ENUM('SUPER_ADMIN', 'ADMIN', 'CLIENT', 'VIEWER') DEFAULT 'CLIENT',
    is_active    BOOLEAN DEFAULT TRUE,
    last_login   TIMESTAMP,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE SET NULL
);

-- ── SERVICE CATALOG ──
CREATE TABLE service_catalog (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug        VARCHAR(100) NOT NULL UNIQUE,
    name        VARCHAR(255) NOT NULL,
    description TEXT,
    icon        VARCHAR(50),
    category    VARCHAR(100),
    is_active   BOOLEAN DEFAULT TRUE,
    sort_order  INT DEFAULT 0
);

-- ── SUBSCRIPTIONS ──
CREATE TABLE subscriptions (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id   BIGINT NOT NULL,
    service_id  BIGINT NOT NULL,
    status      ENUM('ACTIVE', 'SUSPENDED', 'EXPIRED') DEFAULT 'ACTIVE',
    start_date  DATE,
    end_date    DATE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES service_catalog(id) ON DELETE CASCADE
);

-- ── INCIDENTS ──
CREATE TABLE incidents (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id       BIGINT NOT NULL,
    title           VARCHAR(500) NOT NULL,
    description     TEXT,
    severity        ENUM('P1', 'P2', 'P3', 'P4') DEFAULT 'P3',
    status          ENUM('OPEN', 'INVESTIGATING', 'MITIGATED', 'RESOLVED') DEFAULT 'OPEN',
    affected_service VARCHAR(255),
    started_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at     TIMESTAMP NULL,
    mttr_minutes    INT,
    created_by      BIGINT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- ── INCIDENT UPDATES (Timeline) ──
CREATE TABLE incident_updates (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    incident_id BIGINT NOT NULL,
    message     TEXT NOT NULL,
    author_id   BIGINT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ── ALERTS ──
CREATE TABLE alerts (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    tenant_id           BIGINT NOT NULL,
    source              VARCHAR(100),
    alert_name          VARCHAR(255),
    message             TEXT,
    severity            ENUM('CRITICAL', 'WARNING', 'INFO') DEFAULT 'WARNING',
    is_aggregated       BOOLEAN DEFAULT FALSE,
    root_cause_alert_id BIGINT NULL,
    incident_id         BIGINT NULL,
    fired_at            TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at         TIMESTAMP NULL,
    FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
    FOREIGN KEY (root_cause_alert_id) REFERENCES alerts(id) ON DELETE SET NULL,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE SET NULL
);

-- ── SLA REPORTS ──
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
);

-- ── BLOG POSTS ──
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
);

-- ── CASE STUDIES ──
CREATE TABLE case_studies (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    slug         VARCHAR(255) NOT NULL UNIQUE,
    client_name  VARCHAR(255) NOT NULL,
    industry     VARCHAR(100),
    challenge    TEXT,
    solution     TEXT,
    before_text  TEXT,
    after_text   TEXT,
    metrics_json JSON COMMENT '{"mttr_reduction": 85, "uptime": 99.98, ...}',
    tools_used   JSON,
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── CAREERS ──
CREATE TABLE careers (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    title        VARCHAR(255) NOT NULL,
    department   VARCHAR(100),
    location     VARCHAR(255),
    type         ENUM('FULLTIME', 'CONTRACT', 'REMOTE', 'HYBRID') DEFAULT 'FULLTIME',
    description  TEXT,
    requirements TEXT,
    is_active    BOOLEAN DEFAULT TRUE,
    posted_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── CONTACT SUBMISSIONS ──
CREATE TABLE contact_submissions (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name   VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    company     VARCHAR(255),
    phone       VARCHAR(50),
    subject     VARCHAR(255),
    message     TEXT,
    source      VARCHAR(100) DEFAULT 'website',
    is_read     BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ═══════════════════════════════════════════════════════════════════
-- SEED DATA
-- ═══════════════════════════════════════════════════════════════════

-- Default Admin Tenant
INSERT INTO tenants (company_name, plan, contact_email, industry)
VALUES ('Mavi Solution Pvt. Ltd.', 'ENTERPRISE', 'admin@mavision.in', 'SRE/DevOps');

-- Super Admin User (password: Admin@123 — bcrypt hashed)
INSERT INTO users (tenant_id, email, password_hash, full_name, role)
VALUES (1, 'admin@mavision.in',
        '$2b$10$b0VpHtIlAJBaKn4yWDfSR.52rYmalYzj8LjYXZxO8hPdPNOlECRlW',
        'System Administrator', 'SUPER_ADMIN');

-- Service Catalog
INSERT INTO service_catalog (slug, name, description, icon, category, sort_order) VALUES
('sre-as-a-service', 'SRE as a Service', '24/7 proactive incident management, on-call rotation, and deep Root Cause Analysis', '🛡️', 'Core SRE', 1),
('monitoring-observability', 'Monitoring & Observability', 'Single pane of glass with Grafana, Prometheus, and Datadog — real-time insights across every layer', '📡', 'Monitoring', 2),
('devops-automation', 'DevOps Automation', 'High-performance CI/CD pipelines and Infrastructure as Code at scale with Terraform and Ansible', '🔧', 'Automation', 3),
('cloudops', 'CloudOps', 'Cloud management, cost optimization, auto-scaling, multi-region failover across AWS, Azure, GCP', '☁️', 'Cloud', 4),
('performance-engineering', 'Performance Engineering', 'Load testing, capacity planning, and infrastructure fine-tuning to eliminate bottlenecks', '🚀', 'Performance', 5),
('web-hosting-smb', 'Web Hosting for SMBs', 'Reliable managed hosting — secure, SSL/TLS, CDN, DDoS Shield, fully monitored', '🏗️', 'Hosting', 6),
('offshore-dev-center', 'Offshore Dev Center', 'Full-stack Agile squads that plug directly into your organization — DevOps-native engineers', '👥', 'ODC', 7);

-- Demo Client Tenant
INSERT INTO tenants (company_name, plan, contact_email, industry)
VALUES ('Placibo Technologies', 'GROWTH', 'ops@placibo.io', 'SaaS/Fintech');

-- Demo Client User (password: Client@123)
INSERT INTO users (tenant_id, email, password_hash, full_name, role)
VALUES (2, 'client@placibo.io',
        '$2b$10$WWDmu.lnSl45Myl4TDdDm.duKm8ULV7Ldn.001qyOzJ7rbBgNxFi2',
        'Placibo Ops Team', 'CLIENT');
