/**
 * Path resolution utilities for Claude Code directories
 */

import * as path from 'path';
import * as os from 'os';
import * as fs from 'fs';

/**
 * Get the Claude Code configuration directory
 * @returns Absolute path to ~/.claude directory
 */
export function getClaudeDirectory(): string {
  return path.join(os.homedir(), '.claude');
}

/**
 * Get the Claude Code projects directory where session files are stored
 * @returns Absolute path to ~/.claude/projects directory
 */
export function getProjectsDirectory(): string {
  return path.join(getClaudeDirectory(), 'projects');
}

/**
 * Check if Claude Code directory exists
 * @returns true if ~/.claude directory exists
 */
export function claudeDirectoryExists(): boolean {
  const claudeDir = getClaudeDirectory();
  return fs.existsSync(claudeDir) && fs.statSync(claudeDir).isDirectory();
}

/**
 * Check if Claude Code projects directory exists
 * @returns true if ~/.claude/projects directory exists
 */
export function projectsDirectoryExists(): boolean {
  const projectsDir = getProjectsDirectory();
  return fs.existsSync(projectsDir) && fs.statSync(projectsDir).isDirectory();
}

/**
 * Get all project directories (subdirectories of ~/.claude/projects/)
 * @returns Array of absolute paths to project directories
 */
export function getProjectDirectories(): string[] {
  const projectsDir = getProjectsDirectory();

  if (!projectsDirectoryExists()) {
    return [];
  }

  try {
    const entries = fs.readdirSync(projectsDir, { withFileTypes: true });
    return entries
      .filter(entry => entry.isDirectory())
      .map(entry => path.join(projectsDir, entry.name));
  } catch (error) {
    console.error('Error reading projects directory:', error);
    return [];
  }
}

/**
 * Get all JSONL session files in a project directory
 * @param projectDir Absolute path to project directory
 * @returns Array of absolute paths to .jsonl files
 */
export function getSessionFiles(projectDir: string): string[] {
  if (!fs.existsSync(projectDir)) {
    return [];
  }

  try {
    const entries = fs.readdirSync(projectDir, { withFileTypes: true });
    return entries
      .filter(entry => entry.isFile() && entry.name.endsWith('.jsonl'))
      .map(entry => path.join(projectDir, entry.name));
  } catch (error) {
    console.error(`Error reading project directory ${projectDir}:`, error);
    return [];
  }
}

/**
 * Get all session files across all projects
 * @returns Array of absolute paths to all .jsonl session files
 */
export function getAllSessionFiles(): string[] {
  const projectDirs = getProjectDirectories();
  const allFiles: string[] = [];

  for (const projectDir of projectDirs) {
    const sessionFiles = getSessionFiles(projectDir);
    allFiles.push(...sessionFiles);
  }

  return allFiles;
}

/**
 * Extract project name from project directory path
 * @param projectDir Absolute path to project directory
 * @returns Project directory name (hash)
 */
export function getProjectName(projectDir: string): string {
  return path.basename(projectDir);
}

/**
 * Get the stats-cache.json file path if it exists
 * @returns Absolute path to stats-cache.json or null if it doesn't exist
 */
export function getStatsCachePath(): string | null {
  const cachePath = path.join(getClaudeDirectory(), 'stats-cache.json');
  return fs.existsSync(cachePath) ? cachePath : null;
}
