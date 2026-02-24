# Security Policy

## Reporting a Vulnerability

We take the security of AVQAS seriously. If you discover a security vulnerability, please follow these steps:

### Do NOT:
- Open a public GitHub issue
- Disclose the vulnerability publicly

### Do:
1. **Email the security team** with details of the vulnerability
2. **Provide sufficient information** to reproduce the issue:
   - Type of vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if available)

3. **Wait for acknowledgment** before disclosing to others

## Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity (critical issues within 7 days)

## Security Best Practices

When using AVQAS:

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong JWT secrets in production
   - Rotate secrets regularly

2. **Database Security**
   - Use strong database passwords
   - Limit database user permissions
   - Keep PostgreSQL updated

3. **Authentication**
   - Use HTTPS in production
   - Implement rate limiting
   - Use secure session management

4. **File Uploads**
   - Validate file types
   - Limit file sizes
   - Scan for malware

5. **API Security**
   - Validate all inputs
   - Use parameterized queries
   - Implement proper CORS policies

## Known Security Considerations

- Ensure JWT_SECRET is changed from default value
- Use environment-specific configurations
- Regular dependency updates (`npm audit`)

## Updates

Security updates will be released as patch versions. Keep your installation up to date.

---

Last updated: February 2026
