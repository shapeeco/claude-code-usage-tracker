# Claude Code Usage Tracker

Track and visualize your Claude Code usage patterns, token consumption, and tool statistics directly in VSCode.

## Features

- 📊 **Real-time Usage Tracking** - Monitor token usage and costs as you work
- 📈 **Session Statistics** - View detailed metrics for each Claude Code session
- 🔧 **Tool Usage Analytics** - See which tools you use most frequently
- 💰 **Cost Estimation** - Track estimated costs based on token consumption
- ⚡ **Live Updates** - Automatic refresh when Claude Code creates new sessions

## Installation

### From Source

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to compile TypeScript
4. Press F5 in VSCode to launch the Extension Development Host

### Requirements

- VSCode 1.85.0 or higher
- Claude Code installed and used at least once (creates `~/.claude` directory)

## Usage

1. Open the Claude Usage sidebar panel (activity bar icon)
2. View your usage statistics in the Overview, Sessions, and Tool Usage tabs
3. Click the refresh button to manually update data
4. Configure update interval and token pricing in VSCode settings

## Configuration

Access settings via `Preferences > Settings > Claude Usage Tracker`

- `claudeUsage.updateInterval` - How often to refresh data (seconds, default: 30)
- `claudeUsage.showStatusBar` - Show current session stats in status bar (default: true)
- `claudeUsage.tokenPricing` - Token pricing per 1K tokens in USD

## Data Source

This extension reads session data from `~/.claude/projects/` which contains JSONL files with:
- Token usage (input, output, cache)
- Tool execution history
- Session timestamps and metadata

All data is read locally - nothing is sent to external servers.

## Development

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch mode for development
npm run watch

# Package extension
npm run package
```

## License

MIT

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on:

- Setting up the development environment
- Code style and conventions
- Submitting pull requests
- Reporting bugs and requesting features

### Quick Start for Contributors

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes and test thoroughly
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to your fork (`git push origin feature/amazing-feature`)
6. Open a Pull Request

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the full guidelines.

## Changelog

### 1.0.0 (Initial Release)
- Real-time session tracking
- Token usage and cost estimation
- Tree view UI for overview, sessions, and tools
- Configurable refresh intervals
