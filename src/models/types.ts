/**
 * Type definitions for Claude Code Usage Tracker
 */

/** Session message structure from Claude Code JSONL files */
export interface SessionMessage {
  uuid: string;
  timestamp: string;
  sessionId: string;
  agentId?: string;
  cwd?: string;
  gitBranch?: string;
  message?: {
    role: 'user' | 'assistant';
    model?: string;
    usage?: TokenUsage;
    content?: MessageContent[];
  };
}

/** Token usage information from API responses */
export interface TokenUsage {
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens?: number;
  cache_creation_input_tokens?: number;
}

/** Message content (tools and text) */
export interface MessageContent {
  type: 'tool_use' | 'tool_result' | 'text';
  name?: string; // Tool name for tool_use
  id?: string;
}

/** Aggregated session metrics */
export interface SessionMetrics {
  id: string;
  startTime: Date;
  endTime: Date;
  messageCount: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  cacheReadTokens: number;
  cacheCreationTokens: number;
  toolUsage: Map<string, number>; // tool name -> count
  agentId?: string;
  projectPath?: string;
}

/** Project-level aggregated metrics */
export interface ProjectMetrics {
  path: string;
  sessionCount: number;
  totalTokens: number;
  totalCost: number;
  averageSessionTokens: number;
  toolDistribution: Map<string, number>;
  firstSession: Date;
  lastSession: Date;
}

/** Global metrics across all projects */
export interface GlobalMetrics {
  totalSessions: number;
  totalTokens: number;
  totalCost: number;
  topProjects: Array<{path: string; tokens: number; cost: number}>;
  toolUsageHistory: Map<string, number>;
}

/** Daily metrics for historical analysis */
export interface DailyMetrics {
  date: string; // ISO date string (YYYY-MM-DD)
  sessions: number;
  messages: number;
  inputTokens: number;
  outputTokens: number;
  cacheTokens: number;
  cost: number;
}

/** Time-based metrics rollup */
export interface TimeBasedMetrics {
  daily: Map<string, DailyMetrics>;
  weekly: Map<string, DailyMetrics>;
  monthly: Map<string, DailyMetrics>;
}

/** Complete usage metrics for display */
export interface UsageMetrics {
  session: SessionMetrics[];
  project: ProjectMetrics[];
  global: GlobalMetrics;
  timeBased: TimeBasedMetrics;
  lastUpdated: Date;
}

/** Cache entry for parsed sessions */
export interface CachedMetrics {
  sessionId: string;
  metrics: SessionMetrics;
  lastModified: number; // File mtime
  lastParsed: Date;
}

/** Configuration for token pricing */
export interface TokenPricing {
  inputTokens: number;      // Per 1K tokens
  outputTokens: number;      // Per 1K tokens
  cacheRead: number;         // Per 1K tokens
  cacheWrite: number;        // Per 1K tokens
}
