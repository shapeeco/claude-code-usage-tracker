/**
 * Session file parser for Claude Code JSONL files
 */

import * as fs from 'fs';
import * as readline from 'readline';
import { SessionMessage, SessionMetrics, TokenUsage } from '../models/types';

/**
 * Parse a single line of JSONL into a SessionMessage
 * @param line JSON string line
 * @returns Parsed SessionMessage or null if invalid
 */
export function parseSessionLine(line: string): SessionMessage | null {
  try {
    const data = JSON.parse(line);
    return data as SessionMessage;
  } catch (error) {
    console.error('Error parsing session line:', error);
    return null;
  }
}

/**
 * Stream-parse a session JSONL file and yield messages
 * @param filePath Absolute path to .jsonl file
 * @yields SessionMessage objects
 */
export async function* parseSessionFile(filePath: string): AsyncGenerator<SessionMessage> {
  if (!fs.existsSync(filePath)) {
    return;
  }

  const fileStream = fs.createReadStream(filePath, { encoding: 'utf-8' });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    if (line.trim()) {
      const message = parseSessionLine(line);
      if (message) {
        yield message;
      }
    }
  }
}

/**
 * Parse a session file and aggregate metrics
 * @param filePath Absolute path to .jsonl file
 * @returns SessionMetrics or null if parsing fails
 */
export async function parseSessionMetrics(filePath: string): Promise<SessionMetrics | null> {
  const messages: SessionMessage[] = [];

  try {
    for await (const message of parseSessionFile(filePath)) {
      messages.push(message);
    }
  } catch (error) {
    console.error(`Error parsing session file ${filePath}:`, error);
    return null;
  }

  if (messages.length === 0) {
    return null;
  }

  // Extract session ID from first message
  const sessionId = messages[0].sessionId || path.basename(filePath, '.jsonl');

  // Calculate timestamps
  const timestamps = messages
    .map(m => new Date(m.timestamp))
    .filter(d => !isNaN(d.getTime()));

  const startTime = timestamps.length > 0
    ? new Date(Math.min(...timestamps.map(d => d.getTime())))
    : new Date();

  const endTime = timestamps.length > 0
    ? new Date(Math.max(...timestamps.map(d => d.getTime())))
    : new Date();

  // Aggregate token usage
  let totalInputTokens = 0;
  let totalOutputTokens = 0;
  let cacheReadTokens = 0;
  let cacheCreationTokens = 0;

  for (const message of messages) {
    if (message.message?.usage) {
      const usage = message.message.usage;
      totalInputTokens += usage.input_tokens || 0;
      totalOutputTokens += usage.output_tokens || 0;
      cacheReadTokens += usage.cache_read_input_tokens || 0;
      cacheCreationTokens += usage.cache_creation_input_tokens || 0;
    }
  }

  // Aggregate tool usage
  const toolUsage = new Map<string, number>();

  for (const message of messages) {
    if (message.message?.content) {
      for (const content of message.message.content) {
        if (content.type === 'tool_use' && content.name) {
          const currentCount = toolUsage.get(content.name) || 0;
          toolUsage.set(content.name, currentCount + 1);
        }
      }
    }
  }

  // Extract agent ID and project path
  const agentId = messages[0].agentId;
  const projectPath = messages[0].cwd;

  return {
    id: sessionId,
    startTime,
    endTime,
    messageCount: messages.length,
    totalInputTokens,
    totalOutputTokens,
    cacheReadTokens,
    cacheCreationTokens,
    toolUsage,
    agentId,
    projectPath
  };
}

/**
 * Read the last N lines from a file (for recent activity)
 * @param filePath Absolute path to file
 * @param n Number of lines to read
 * @returns Array of SessionMessage objects
 */
export async function parseLastNMessages(filePath: string, n: number = 10): Promise<SessionMessage[]> {
  const messages: SessionMessage[] = [];

  try {
    for await (const message of parseSessionFile(filePath)) {
      messages.push(message);
    }
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return [];
  }

  // Return last N messages
  return messages.slice(-n);
}

/**
 * Check if a file has been modified since a given timestamp
 * @param filePath Absolute path to file
 * @param since Timestamp to compare against
 * @returns true if file was modified after the given timestamp
 */
export function isFileModifiedSince(filePath: string, since: Date): boolean {
  if (!fs.existsSync(filePath)) {
    return false;
  }

  try {
    const stats = fs.statSync(filePath);
    return stats.mtime > since;
  } catch (error) {
    console.error(`Error checking file modification time for ${filePath}:`, error);
    return false;
  }
}

/**
 * Get file modification time
 * @param filePath Absolute path to file
 * @returns File modification time or null if file doesn't exist
 */
export function getFileModificationTime(filePath: string): Date | null {
  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const stats = fs.statSync(filePath);
    return stats.mtime;
  } catch (error) {
    console.error(`Error getting file modification time for ${filePath}:`, error);
    return null;
  }
}

// Import path for basename
import * as path from 'path';
