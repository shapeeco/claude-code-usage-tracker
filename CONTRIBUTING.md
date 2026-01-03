# Contributing to Claude Code Usage Tracker

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. **Fork the repository** - Click the "Fork" button on GitHub
2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR-USERNAME/claude-code-usage-tracker.git
   cd claude-code-usage-tracker
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. **Make your changes** in the appropriate files
2. **Test your changes**:
   - Run `npm run compile` to build
   - Press F5 in VSCode to test in Extension Development Host
3. **Follow code style**:
   - Run `npm run lint` to check for issues
   - Follow existing code patterns and conventions
4. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Description of your changes"
   ```

## Commit Message Guidelines

- Use clear, descriptive commit messages
- Start with a verb in present tense (e.g., "Add", "Fix", "Update")
- Keep the first line under 72 characters
- Reference issue numbers when applicable (e.g., "Fix #123")

Examples:
- `Add support for custom date ranges`
- `Fix token calculation for cache reads`
- `Update README with new configuration options`

## Pull Request Process

1. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
2. **Open a Pull Request** on GitHub
3. **Fill out the PR template** with all requested information
4. **Wait for review** - A maintainer will review your changes
5. **Make requested changes** if any are needed
6. **Merge** - Once approved, your PR will be merged!

## What to Contribute

### Good First Issues
- Documentation improvements
- Bug fixes
- UI/UX enhancements
- Additional statistics or metrics

### Feature Requests
- Open an issue first to discuss major features
- Ensure the feature aligns with project goals
- Consider backwards compatibility

### Bug Reports
- Check if the issue already exists
- Provide detailed reproduction steps
- Include your environment (VSCode version, OS, etc.)

## Code Review Guidelines

Your PR will be reviewed for:
- **Functionality** - Does it work as intended?
- **Code Quality** - Is it clean, readable, and maintainable?
- **Testing** - Have you tested the changes?
- **Documentation** - Are changes documented if needed?
- **Breaking Changes** - Are they necessary and well-communicated?

## Project Structure

```
claude-code-usage-tracker/
├── src/
│   ├── extension.ts          # Main extension entry point
│   ├── data/                  # Data parsing and processing
│   ├── models/                # Type definitions
│   ├── ui/                    # UI components and tree views
│   └── utils/                 # Utility functions
├── resources/                 # Icons and assets
├── .vscode/                   # VSCode debug configuration
└── out/                       # Compiled JavaScript (generated)
```

## Development Tips

- Use TypeScript strict mode features
- Follow VSCode extension best practices
- Keep functions small and focused
- Add comments for complex logic
- Test edge cases (empty data, missing files, etc.)

## Need Help?

- Open an issue for questions
- Review existing issues and PRs
- Check the README for setup instructions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
