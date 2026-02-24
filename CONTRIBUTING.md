# Contributing to AVQAS

Thank you for considering contributing to AVQAS! This document outlines the process for contributing to this project.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and collaborative environment.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear, descriptive title
- Steps to reproduce the problem
- Expected vs actual behavior
- Screenshots (if applicable)
- Your environment (OS, Node version, browser)

### Suggesting Features

Feature requests are welcome! Please:
- Check if the feature has already been suggested
- Provide a clear description of the feature
- Explain why it would be useful
- Include examples or mockups if possible

### Pull Requests

1. **Fork the repository** and create your branch from `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Write clean code** following the existing style
   - Use meaningful variable and function names
   - Add comments for complex logic
   - Follow React best practices

3. **Test your changes thoroughly**
   - Test on different screen sizes (responsive design)
   - Test user and admin roles
   - Verify database operations work correctly

4. **Commit with clear messages**
   ```bash
   git commit -m "feat: add new sensor visualization component"
   ```

   Commit message prefixes:
   - `feat:` - New feature
   - `fix:` - Bug fix
   - `docs:` - Documentation changes
   - `style:` - Code style changes (formatting)
   - `refactor:` - Code refactoring
   - `test:` - Adding tests
   - `chore:` - Maintenance tasks

5. **Push to your fork** and submit a pull request
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Wait for review**
   - Address any feedback from reviewers
   - Keep your PR updated with the main branch

## Development Setup

See the main [README.md](README.md) for setup instructions.

### Coding Standards

- **JavaScript/React**: Follow ESLint configuration
- **CSS**: Use Tailwind utility classes when possible
- **File naming**: Use PascalCase for components, camelCase for utilities
- **Component structure**: One component per file

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring

### Database Changes

If your changes require database schema modifications:
1. Update `server/schema.sql`
2. Create a migration script in `server/` if needed
3. Document the changes in your PR

## Questions?

Feel free to reach out to the maintainers if you have any questions about contributing.
