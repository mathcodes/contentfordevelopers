-- Design only; do not execute against production. PostgreSQL.
create table tenant (id uuid primary key, name text not null);
create table app_user (id uuid primary key, auth_subject text unique not null);
create table membership (tenant_id uuid references tenant, user_id uuid references app_user, role text not null check (role in ('owner','member')), primary key (tenant_id,user_id));
create table installation (tenant_id uuid references tenant, id bigint not null, revoked_at timestamptz, primary key (tenant_id,id));
create table repository (tenant_id uuid not null, id bigint not null, installation_id bigint not null, full_name text not null, primary key (tenant_id,id), foreign key (tenant_id,installation_id) references installation);
create table snapshot (tenant_id uuid not null, repo_id bigint not null, id uuid not null, commit_sha text not null, scanned_at timestamptz not null default now(), primary key (tenant_id,id), unique (tenant_id,repo_id,commit_sha), foreign key (tenant_id,repo_id) references repository);
create table dependency (tenant_id uuid not null, snapshot_id uuid not null, ecosystem text not null, package_name text not null, version text not null, primary key (tenant_id,snapshot_id,ecosystem,package_name,version), foreign key (tenant_id,snapshot_id) references snapshot);
create table advisory (source text not null, external_id text not null, ecosystem text not null, package_name text not null, affected_range text not null, source_url text not null, updated_at timestamptz not null, primary key (source,external_id,ecosystem,package_name,affected_range));
create table finding (tenant_id uuid not null, snapshot_id uuid not null, ecosystem text not null, package_name text not null, version text not null, source text not null, external_id text not null, affected_range text not null, status text not null check (status in ('affected','unknown','unaffected')), acknowledged_at timestamptz, primary key (tenant_id,snapshot_id,ecosystem,package_name,version,source,external_id,affected_range), foreign key (tenant_id,snapshot_id,ecosystem,package_name,version) references dependency, foreign key (source,external_id,ecosystem,package_name,affected_range) references advisory);
create table job (tenant_id uuid references tenant, id uuid not null, idempotency_key text not null, status text not null check (status in ('queued','running','done','failed')), attempts integer not null default 0, created_at timestamptz not null default now(), primary key (tenant_id,id), unique (tenant_id,idempotency_key));
create table usage_event (tenant_id uuid references tenant, id uuid not null, input_tokens bigint not null default 0 check (input_tokens >= 0), output_tokens bigint not null default 0 check (output_tokens >= 0), cost_usd numeric(12,6) not null default 0 check (cost_usd >= 0), created_at timestamptz not null default now(), primary key (tenant_id,id));
create index dependency_package_idx on dependency (ecosystem,package_name,version);
-- Before deployment: add RLS policies tied to verified membership, restricted roles,
-- retention/deletion rules, advisory revision history, digest preferences, job leases,
-- billing and webhook delivery tables. Test migrations and tenant isolation.

