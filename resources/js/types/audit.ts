export type AuditUserRef = {
    name: string;
    email?: string | null;
} | null;

export type AuditLoginAttempt = {
    id: number;
    email: string;
    ip_address: string | null;
    user_agent: string | null;
    successful: boolean;
    failure_reason: string | null;
    created_at: string;
    user: AuditUserRef;
};

export type AuditAccessLog = {
    id: number;
    method: string;
    path: string;
    route_name: string | null;
    resource_type: string | null;
    status_code: number;
    ip_address: string | null;
    duration_ms: number;
    created_at: string;
    user: AuditUserRef;
};

export type AuditActionLog = {
    id: number;
    log_name: string | null;
    description: string;
    event: string | null;
    subject_type: string | null;
    subject_id: number | null;
    causer: AuditUserRef;
    properties: Record<string, unknown>;
    created_at: string | null;
};

export type AuditCounterRow = {
    path?: string;
    route_name: string | null;
    count?: number;
    total?: number;
    last_visited_at?: string | null;
};

export type AuditTotals = {
    login_attempts: number;
    failed_attempts: number;
    unique_ips: number;
    access_logs: number;
    actions: number;
    page_visits: number;
};
