/**
 * Claude Code Usage Tracker Extension
 * Main entry point for the VSCode extension
 */

import * as vscode from 'vscode';
import { UsageOverviewProvider } from './ui/treeView/overviewProvider';
import { parseSessionMetrics } from './data/sessionParser';
import { getAllSessionFiles, claudeDirectoryExists } from './utils/pathResolver';
import { SessionMetrics } from './models/types';

let overviewProvider: UsageOverviewProvider;

/**
 * Extension activation
 */
export async function activate(context: vscode.ExtensionContext) {
  console.log('Claude Code Usage Tracker is now active');

  // Check if Claude directory exists
  if (!claudeDirectoryExists()) {
    vscode.window.showWarningMessage(
      'Claude Code directory not found. Make sure Claude Code is installed and has been used at least once.'
    );
  }

  // Initialize tree view provider
  overviewProvider = new UsageOverviewProvider();

  // Register tree view
  const overviewTreeView = vscode.window.createTreeView('claude-usage-overview', {
    treeDataProvider: overviewProvider
  });

  context.subscriptions.push(overviewTreeView);

  // Register refresh command
  const refreshCommand = vscode.commands.registerCommand('claudeUsage.refresh', async () => {
    await refreshUsageData();
    vscode.window.showInformationMessage('Claude usage data refreshed');
  });

  context.subscriptions.push(refreshCommand);

  // Register export command (placeholder for now)
  const exportCommand = vscode.commands.registerCommand('claudeUsage.exportData', () => {
    vscode.window.showInformationMessage('Export feature coming soon!');
  });

  context.subscriptions.push(exportCommand);

  // Initial data load
  await refreshUsageData();

  // Set up periodic refresh (every 30 seconds by default)
  const config = vscode.workspace.getConfiguration('claudeUsage');
  const updateInterval = config.get<number>('updateInterval', 30);

  const refreshTimer = setInterval(async () => {
    await refreshUsageData();
  }, updateInterval * 1000);

  context.subscriptions.push({
    dispose: () => clearInterval(refreshTimer)
  });

  console.log('Claude Code Usage Tracker initialized successfully');
}

/**
 * Refresh usage data from session files
 */
async function refreshUsageData(): Promise<void> {
  try {
    // Get all session files
    const sessionFiles = getAllSessionFiles();

    if (sessionFiles.length === 0) {
      console.log('No session files found');
      overviewProvider.updateMetrics([]);
      return;
    }

    console.log(`Found ${sessionFiles.length} session files`);

    // Parse session files
    const metricsPromises = sessionFiles.map(file => parseSessionMetrics(file));
    const metricsResults = await Promise.all(metricsPromises);

    // Filter out null results
    const validMetrics = metricsResults.filter((m): m is SessionMetrics => m !== null);

    console.log(`Parsed ${validMetrics.length} sessions successfully`);

    // Update tree view
    overviewProvider.updateMetrics(validMetrics);
  } catch (error) {
    console.error('Error refreshing usage data:', error);
    vscode.window.showErrorMessage(`Failed to refresh usage data: ${error}`);
  }
}

/**
 * Extension deactivation
 */
export function deactivate() {
  console.log('Claude Code Usage Tracker deactivated');
}
