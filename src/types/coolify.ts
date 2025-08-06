/**
 * Coolify API Types
 * Based on Coolify documentation: https://coolify.io/docs/api
 */

export interface CoolifyConfig {
  baseUrl: string;
  apiToken: string;
  teamId?: string | undefined;
}

export interface CoolifyApiResponse<T = any> {
  data?: T;
  message?: string;
  error?: string;
  success?: boolean;
}

export interface Application {
  id: string;
  name: string;
  description?: string;
  git_repository?: string;
  git_branch?: string;
  build_pack?: string;
  status: 'running' | 'stopped' | 'building' | 'error';
  fqdn?: string;
  environment_variables?: EnvironmentVariable[];
  created_at: string;
  updated_at: string;
}

export interface EnvironmentVariable {
  id?: string | undefined;
  key: string;
  value: string;
  is_preview?: boolean | undefined;
  is_build_time?: boolean | undefined;
  is_sensitive?: boolean | undefined;
}

export interface DeploymentStatus {
  id: string;
  status: 'building' | 'success' | 'failed' | 'cancelled';
  started_at?: string;
  finished_at?: string;
  logs?: string[];
}

export interface Domain {
  id?: string;
  domain: string;
  is_https?: boolean;
  certificate?: {
    id: string;
    domain: string;
    status: 'active' | 'pending' | 'expired';
  };
}

export interface Server {
  id: string;
  name: string;
  ip: string;
  port: number;
  user: string;
  status: 'reachable' | 'unreachable' | 'validating';
}

export interface Team {
  id: string;
  name: string;
  description?: string;
}

export interface Service {
  id: string;
  name: string;
  type: string;
  status: 'running' | 'stopped' | 'error';
  configuration?: Record<string, any>;
}

export interface LogEntry {
  timestamp: string;
  level: 'info' | 'error' | 'warning' | 'debug';
  message: string;
  source?: string;
}

export interface HealthCheck {
  status: 'healthy' | 'unhealthy' | 'unknown';
  last_check?: string;
  details?: Record<string, any>;
}

export interface DocumentationEntry {
  id: string;
  title: string;
  content: string;
  category: 'api' | 'guide' | 'troubleshooting' | 'configuration' | 'deployment';
  tags: string[];
  url?: string;
}

export interface DocumentationSearchResult {
  entries: DocumentationEntry[];
  total: number;
  query: string;
}
