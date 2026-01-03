/**
 * Tree view provider for Claude Code usage overview
 */

import * as vscode from 'vscode';
import { formatNumber, formatCost, formatDuration } from '../../utils/formatters';
import { SessionMetrics } from '../../models/types';

export class UsageOverviewProvider implements vscode.TreeDataProvider<UsageTreeItem> {
  private _onDidChangeTreeData = new vscode.EventEmitter<UsageTreeItem | undefined>();
  readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

  private sessionMetrics: SessionMetrics[] = [];

  constructor() {}

  /**
   * Update the session metrics and refresh the tree
   * @param metrics Array of session metrics
   */
  updateMetrics(metrics: SessionMetrics[]): void {
    this.sessionMetrics = metrics;
    this.refresh();
  }

  /**
   * Refresh the tree view
   */
  refresh(): void {
    this._onDidChangeTreeData.fire(undefined);
  }

  getTreeItem(element: UsageTreeItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: UsageTreeItem): vscode.ProviderResult<UsageTreeItem[]> {
    if (!element) {
      // Root level items
      return this.getRootItems();
    }

    // Child items
    return element.children || [];
  }

  private getRootItems(): UsageTreeItem[] {
    const items: UsageTreeItem[] = [];

    // Calculate metrics
    const totalSessions = this.sessionMetrics.length;
    const totalTokens = this.sessionMetrics.reduce(
      (sum, m) => sum + m.totalInputTokens + m.totalOutputTokens,
      0
    );
    const totalInputTokens = this.sessionMetrics.reduce((sum, m) => sum + m.totalInputTokens, 0);
    const totalOutputTokens = this.sessionMetrics.reduce((sum, m) => sum + m.totalOutputTokens, 0);

    // Estimate cost (using default pricing)
    const inputCost = (totalInputTokens / 1000) * 0.003;
    const outputCost = (totalOutputTokens / 1000) * 0.015;
    const totalCost = inputCost + outputCost;

    // Create root items
    items.push(
      new UsageTreeItem(
        '📊 All Time',
        vscode.TreeItemCollapsibleState.Expanded,
        undefined,
        [
          new UsageTreeItem(
            `Sessions: ${totalSessions}`,
            vscode.TreeItemCollapsibleState.None
          ),
          new UsageTreeItem(
            `Tokens: ${formatNumber(totalTokens)} (Input: ${formatNumber(totalInputTokens)}, Output: ${formatNumber(totalOutputTokens)})`,
            vscode.TreeItemCollapsibleState.None
          ),
          new UsageTreeItem(
            `Estimated Cost: ${formatCost(totalCost)}`,
            vscode.TreeItemCollapsibleState.None
          )
        ]
      )
    );

    // Current session (if any recent sessions)
    if (totalSessions > 0) {
      const latestSession = this.sessionMetrics[this.sessionMetrics.length - 1];
      const duration = latestSession.endTime.getTime() - latestSession.startTime.getTime();
      const sessionTokens = latestSession.totalInputTokens + latestSession.totalOutputTokens;

      items.push(
        new UsageTreeItem(
          '🟢 Latest Session',
          vscode.TreeItemCollapsibleState.Expanded,
          undefined,
          [
            new UsageTreeItem(
              `Duration: ${formatDuration(duration)}`,
              vscode.TreeItemCollapsibleState.None
            ),
            new UsageTreeItem(
              `Tokens: ${formatNumber(sessionTokens)}`,
              vscode.TreeItemCollapsibleState.None
            ),
            new UsageTreeItem(
              `Messages: ${latestSession.messageCount}`,
              vscode.TreeItemCollapsibleState.None
            )
          ]
        )
      );
    }

    // If no sessions found
    if (totalSessions === 0) {
      items.push(
        new UsageTreeItem(
          'No sessions found',
          vscode.TreeItemCollapsibleState.None,
          'Click refresh or start using Claude Code'
        )
      );
    }

    return items;
  }
}

export class UsageTreeItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
    public readonly tooltip?: string,
    public readonly children?: UsageTreeItem[]
  ) {
    super(label, collapsibleState);
    this.tooltip = tooltip || label;
  }
}
