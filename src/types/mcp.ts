/**
 * MCP Server Types
 * Based on Model Context Protocol specifications
 */

import { z } from 'zod';

// Tool Input Schemas using Zod for validation
export const DeployApplicationSchema = z.object({
  applicationId: z.string().describe('The ID of the application to deploy'),
  force: z.boolean().optional().describe('Force deployment even if another deployment is in progress'),
  branch: z.string().optional().describe('Git branch to deploy (if different from configured)'),
});

export const GetApplicationSchema = z.object({
  applicationId: z.string().describe('The ID of the application to retrieve'),
});

export const UpdateEnvironmentVariablesSchema = z.object({
  applicationId: z.string().describe('The ID of the application'),
  variables: z.array(z.object({
    key: z.string().describe('Environment variable key'),
    value: z.string().describe('Environment variable value'),
    is_sensitive: z.boolean().optional().describe('Whether this is a sensitive variable'),
    is_build_time: z.boolean().optional().describe('Whether this variable is available at build time'),
  })).describe('Array of environment variables to set'),
});

export const SetDomainSchema = z.object({
  applicationId: z.string().describe('The ID of the application'),
  domain: z.string().describe('The domain name to set'),
  enableHttps: z.boolean().optional().describe('Whether to enable HTTPS/SSL'),
});

export const GetLogsSchema = z.object({
  applicationId: z.string().describe('The ID of the application'),
  lines: z.number().optional().describe('Number of log lines to retrieve (default: 100)'),
  since: z.string().optional().describe('Retrieve logs since this timestamp (ISO format)'),
});

export const CreateApplicationSchema = z.object({
  name: z.string().describe('Name of the application'),
  description: z.string().optional().describe('Description of the application'),
  git_repository: z.string().describe('Git repository URL'),
  git_branch: z.string().optional().describe('Git branch (default: main)'),
  build_pack: z.string().optional().describe('Build pack to use (nixpacks, dockerfile, etc.)'),
  serverId: z.string().describe('Server ID where to deploy the application'),
});

export const ListApplicationsSchema = z.object({
  serverId: z.string().optional().describe('Filter applications by server ID'),
  status: z.enum(['running', 'stopped', 'building', 'error']).optional().describe('Filter by application status'),
});

export const GetApplicationStatusSchema = z.object({
  applicationId: z.string().describe('The ID of the application'),
});

export const StopApplicationSchema = z.object({
  applicationId: z.string().describe('The ID of the application to stop'),
});

export const StartApplicationSchema = z.object({
  applicationId: z.string().describe('The ID of the application to start'),
});

export const RestartApplicationSchema = z.object({
  applicationId: z.string().describe('The ID of the application to restart'),
});

export const GetServersSchema = z.object({
  // No parameters needed for listing servers
});

export const GetTeamsSchema = z.object({
  // No parameters needed for listing teams
});

export const GetDocumentationSchema = z.object({
  topic: z.string().describe('Topic to get documentation for (e.g., "deployment", "api", "environment-variables")'),
  category: z.enum(['api', 'guide', 'troubleshooting', 'configuration', 'deployment']).optional().describe('Filter by documentation category'),
});

export const SearchDocumentationSchema = z.object({
  query: z.string().describe('Search query for documentation'),
  category: z.enum(['api', 'guide', 'troubleshooting', 'configuration', 'deployment']).optional().describe('Filter by documentation category'),
  limit: z.number().min(1).max(20).optional().describe('Maximum number of results to return (default: 10)'),
});

export const GetApiReferenceSchema = z.object({
  endpoint: z.string().optional().describe('Specific API endpoint to get documentation for (e.g., "/applications", "/deploy")'),
});

export const GetTroubleshootingSchema = z.object({
  issue: z.string().describe('Issue or error to get troubleshooting help for'),
});

// Type definitions for tool inputs
export type DeployApplicationInput = z.infer<typeof DeployApplicationSchema>;
export type GetApplicationInput = z.infer<typeof GetApplicationSchema>;
export type UpdateEnvironmentVariablesInput = z.infer<typeof UpdateEnvironmentVariablesSchema>;
export type SetDomainInput = z.infer<typeof SetDomainSchema>;
export type GetLogsInput = z.infer<typeof GetLogsSchema>;
export type CreateApplicationInput = z.infer<typeof CreateApplicationSchema>;
export type ListApplicationsInput = z.infer<typeof ListApplicationsSchema>;
export type GetApplicationStatusInput = z.infer<typeof GetApplicationStatusSchema>;
export type StopApplicationInput = z.infer<typeof StopApplicationSchema>;
export type StartApplicationInput = z.infer<typeof StartApplicationSchema>;
export type RestartApplicationInput = z.infer<typeof RestartApplicationSchema>;
export type GetServersInput = z.infer<typeof GetServersSchema>;
export type GetTeamsInput = z.infer<typeof GetTeamsSchema>;
export type GetDocumentationInput = z.infer<typeof GetDocumentationSchema>;
export type SearchDocumentationInput = z.infer<typeof SearchDocumentationSchema>;
export type GetApiReferenceInput = z.infer<typeof GetApiReferenceSchema>;
export type GetTroubleshootingInput = z.infer<typeof GetTroubleshootingSchema>;
