-- ProtoLaunch Database Schema for Neon PostgreSQL
-- Run this in your Neon database console or via psql

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- LEADS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    company VARCHAR(255),
    role VARCHAR(255),
    idea TEXT NOT NULL,
    industry VARCHAR(100),
    timeline VARCHAR(50),
    budget VARCHAR(50),
    status VARCHAR(50) DEFAULT 'new' CHECK (status IN ('new', 'prototype_sent', 'call_booked', 'proposal_sent', 'closed_won', 'closed_lost')),
    prototype_url TEXT,
    walkthrough_url TEXT,
    notes TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    metadata JSONB DEFAULT '{}'::jsonb
);

-- ============================================
-- LEAD ACTIVITIES (Audit Log)
-- ============================================
CREATE TABLE IF NOT EXISTS lead_activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    description TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_by VARCHAR(255)
);

-- ============================================
-- API KEYS (For n8n and external integrations)
-- ============================================
CREATE TABLE IF NOT EXISTS api_keys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    key_hash VARCHAR(255) NOT NULL UNIQUE,
    key_prefix VARCHAR(20) NOT NULL,
    permissions JSONB DEFAULT '["read"]'::jsonb,
    last_used_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expires_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN DEFAULT true
);

-- ============================================
-- RATE LIMITING (Simple in-database rate limiting)
-- ============================================
CREATE TABLE IF NOT EXISTS rate_limits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    identifier VARCHAR(255) NOT NULL,
    endpoint VARCHAR(255) NOT NULL,
    count INTEGER DEFAULT 1,
    window_start TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(identifier, endpoint, window_start)
);

-- ============================================
-- ANALYTICS SNAPSHOTS (Cached analytics data)
-- ============================================
CREATE TABLE IF NOT EXISTS analytics_snapshots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    snapshot_date DATE NOT NULL UNIQUE,
    total_leads INTEGER DEFAULT 0,
    by_status JSONB DEFAULT '{}'::jsonb,
    by_industry JSONB DEFAULT '{}'::jsonb,
    by_budget JSONB DEFAULT '{}'::jsonb,
    conversion_rates JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_industry ON leads(industry);
CREATE INDEX IF NOT EXISTS idx_lead_activities_lead_id ON lead_activities(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_activities_created_at ON lead_activities(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rate_limits_identifier ON rate_limits(identifier, endpoint, window_start);
CREATE INDEX IF NOT EXISTS idx_api_keys_key_hash ON api_keys(key_hash);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-log lead changes to activities
CREATE OR REPLACE FUNCTION log_lead_activity()
RETURNS TRIGGER AS $$
BEGIN
    IF (TG_OP = 'UPDATE') THEN
        -- Log status changes
        IF (NEW.status IS DISTINCT FROM OLD.status) THEN
            INSERT INTO lead_activities (lead_id, action, description, metadata)
            VALUES (NEW.id, 'status_changed',
                    'Status changed from ' || OLD.status || ' to ' || NEW.status,
                    jsonb_build_object('old_status', OLD.status, 'new_status', NEW.status));
        END IF;

        -- Log prototype URL set
        IF (NEW.prototype_url IS NOT NULL AND OLD.prototype_url IS NULL) THEN
            INSERT INTO lead_activities (lead_id, action, description, metadata)
            VALUES (NEW.id, 'prototype_set',
                    'Prototype URL added',
                    jsonb_build_object('url', NEW.prototype_url));
        END IF;
    ELSIF (TG_OP = 'INSERT') THEN
        INSERT INTO lead_activities (lead_id, action, description, metadata)
        VALUES (NEW.id, 'lead_created',
                'Lead created',
                jsonb_build_object('email', NEW.email, 'company', NEW.company));
    END IF;

    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER log_lead_changes AFTER INSERT OR UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION log_lead_activity();

-- Cleanup old rate limit records (run this periodically via cron)
CREATE OR REPLACE FUNCTION cleanup_old_rate_limits()
RETURNS void AS $$
BEGIN
    DELETE FROM rate_limits WHERE window_start < NOW() - INTERVAL '1 hour';
END;
$$ language 'plpgsql';

-- ============================================
-- SAMPLE DATA (Optional - Remove in production)
-- ============================================
-- INSERT INTO leads (name, email, company, role, idea, industry, timeline, budget, status)
-- VALUES
--     ('John Doe', 'john@example.com', 'TechCorp', 'CTO', 'AI-powered analytics dashboard', 'SaaS', '1-2 months', '$10k-$25k', 'new'),
--     ('Jane Smith', 'jane@acme.com', 'ACME Inc', 'Product Manager', 'E-commerce marketplace', 'E-commerce', '2-3 months', '$25k-$50k', 'prototype_sent');

-- ============================================
-- VIEWS
-- ============================================

-- Recent leads view
CREATE OR REPLACE VIEW recent_leads AS
SELECT
    id, name, email, company, industry, status,
    created_at, prototype_url, budget
FROM leads
ORDER BY created_at DESC
LIMIT 100;

-- Lead pipeline summary
CREATE OR REPLACE VIEW pipeline_summary AS
SELECT
    status,
    COUNT(*) as count,
    COUNT(*) * 100.0 / SUM(COUNT(*)) OVER () as percentage
FROM leads
GROUP BY status
ORDER BY
    CASE status
        WHEN 'new' THEN 1
        WHEN 'prototype_sent' THEN 2
        WHEN 'call_booked' THEN 3
        WHEN 'proposal_sent' THEN 4
        WHEN 'closed_won' THEN 5
        WHEN 'closed_lost' THEN 6
    END;

-- ============================================
-- GRANTS (Adjust based on your user setup)
-- ============================================
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_app_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_app_user;
