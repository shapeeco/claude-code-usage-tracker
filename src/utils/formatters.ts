/**
 * Formatting utilities for displaying usage metrics
 */

/**
 * Format a number with appropriate suffix (K, M, B)
 * @param num Number to format
 * @param decimals Number of decimal places (default: 1)
 * @returns Formatted string (e.g., "1.2K", "3.4M")
 */
export function formatNumber(num: number, decimals: number = 1): string {
  if (num === 0) {
    return '0';
  }

  if (num < 1000) {
    return num.toString();
  }

  if (num < 1000000) {
    return (num / 1000).toFixed(decimals) + 'K';
  }

  if (num < 1000000000) {
    return (num / 1000000).toFixed(decimals) + 'M';
  }

  return (num / 1000000000).toFixed(decimals) + 'B';
}

/**
 * Format a cost in USD
 * @param cost Cost in dollars
 * @returns Formatted string (e.g., "$0.12", "$1.45")
 */
export function formatCost(cost: number): string {
  if (cost === 0) {
    return '$0.00';
  }

  if (cost < 0.01) {
    return '<$0.01';
  }

  return `$${cost.toFixed(2)}`;
}

/**
 * Format a duration in milliseconds to human-readable string
 * @param ms Duration in milliseconds
 * @returns Formatted string (e.g., "2h 15m", "45s", "3d 4h")
 */
export function formatDuration(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`;
  }

  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    const remainingHours = hours % 24;
    return remainingHours > 0 ? `${days}d ${remainingHours}h` : `${days}d`;
  }

  if (hours > 0) {
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  }

  if (minutes > 0) {
    const remainingSeconds = seconds % 60;
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`;
  }

  return `${seconds}s`;
}

/**
 * Format a date to a relative time string (e.g., "2 hours ago", "yesterday")
 * @param date Date to format
 * @returns Relative time string
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) {
    return 'just now';
  }

  if (diffMinutes < 60) {
    return diffMinutes === 1 ? '1 minute ago' : `${diffMinutes} minutes ago`;
  }

  if (diffHours < 24) {
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
  }

  if (diffDays === 1) {
    return 'yesterday';
  }

  if (diffDays < 7) {
    return `${diffDays} days ago`;
  }

  // Format as date if more than a week ago
  return date.toLocaleDateString();
}

/**
 * Format a date to ISO date string (YYYY-MM-DD)
 * @param date Date to format
 * @returns ISO date string
 */
export function formatISODate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Format a percentage
 * @param value Value to format
 * @param total Total value
 * @param decimals Number of decimal places (default: 1)
 * @returns Formatted percentage string (e.g., "45.2%")
 */
export function formatPercentage(value: number, total: number, decimals: number = 1): string {
  if (total === 0) {
    return '0%';
  }

  const percentage = (value / total) * 100;
  return `${percentage.toFixed(decimals)}%`;
}
