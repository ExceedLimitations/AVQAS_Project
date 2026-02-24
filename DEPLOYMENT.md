# Deployment Guide

This guide covers deploying AVQAS to production environments.

## Prerequisites

- Node.js 16+ installed on server
- PostgreSQL 12+ database
- Domain name (optional but recommended)
- SSL certificate for HTTPS

## Environment Setup

### 1. Server Requirements

**Minimum Specifications:**
- 2 CPU cores
- 4GB RAM
- 20GB storage
- Ubuntu 20.04+ or similar Linux distribution

**Recommended Specifications:**
- 4 CPU cores
- 8GB RAM
- 50GB SSD storage

### 2. Install Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2
```

### 3. Database Setup

```bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE sincity;
CREATE USER avqas WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE sincity TO avqas;
\q
```

### 4. Clone and Configure

```bash
# Clone repository
git clone https://github.com/yourusername/avqas.git
cd avqas

# Install dependencies
npm install
cd server && npm install && cd ..

# Configure environment
cp server/.env.example server/.env
nano server/.env
```

Update `.env` with production values:
```env
DB_USER=avqas
DB_HOST=localhost
DB_PASSWORD=your_secure_password
DB_NAME=sincity
DB_PORT=5432
JWT_SECRET=generate_a_strong_random_secret_here
PORT=3000
NODE_ENV=production
```

### 5. Initialize Database

```bash
cd server
npm run setup
cd ..
```

### 6. Build Frontend

```bash
npm run build
```

### 7. Start Backend with PM2

```bash
cd server
pm2 start index.js --name avqas-api
pm2 save
pm2 startup
```

## Nginx Configuration

### Install Nginx

```bash
sudo apt install -y nginx
```

### Configure Reverse Proxy

Create `/etc/nginx/sites-available/avqas`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend (built files)
    root /path/to/avqas/dist;
    index index.html;

    # Frontend routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # File uploads
    client_max_body_size 10M;
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/avqas /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## SSL with Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

Certbot will automatically configure HTTPS and set up auto-renewal.

## Environment Variables for Production

Create a production `.env` file with secure values:

```bash
# Generate a strong JWT secret
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Monitoring

### View Logs
```bash
# Application logs
pm2 logs avqas-api

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Monitor Process
```bash
pm2 status
pm2 monit
```

## Backup Strategy

### Database Backups

Create a backup script `/home/user/backup-db.sh`:
```bash
#!/bin/bash
BACKUP_DIR="/home/user/backups"
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U avqas sincity > "$BACKUP_DIR/sincity_$DATE.sql"
# Keep only last 7 days
find $BACKUP_DIR -name "sincity_*.sql" -mtime +7 -delete
```

Set up cron job:
```bash
crontab -e
# Add: 0 2 * * * /home/user/backup-db.sh
```

### File Backups
```bash
# Backup uploads directory
rsync -av /path/to/avqas/server/uploads /backup/location/
```

## Updates and Deployment

### Update Application

```bash
cd /path/to/avqas

# Pull latest changes
git pull origin main

# Update dependencies
npm install
cd server && npm install && cd ..

# Rebuild frontend
npm run build

# Restart backend
pm2 restart avqas-api

# Reload Nginx
sudo systemctl reload nginx
```

### Database Migrations

If schema changes are needed:
```bash
cd server
psql -U avqas -d sincity < migration.sql
```

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secret
- [ ] Enable firewall (ufw)
- [ ] Configure fail2ban
- [ ] Regular system updates
- [ ] Database user has minimal permissions
- [ ] SSL/HTTPS enabled
- [ ] Environment variables secured
- [ ] Regular backups configured
- [ ] Monitor logs for suspicious activity

## Troubleshooting

### Backend won't start
```bash
pm2 logs avqas-api
# Check for database connection errors
```

### Database connection refused
```bash
sudo systemctl status postgresql
sudo -u postgres psql -c "SELECT 1"
```

### Frontend not loading
```bash
ls -la dist/
sudo nginx -t
sudo tail -f /var/log/nginx/error.log
```

## Performance Optimization

1. **Enable gzip in Nginx**
2. **Set up CDN for static assets**
3. **Database indexing** (if needed)
4. **PM2 cluster mode** for multiple cores
5. **Redis for caching** (optional)

## Support

For deployment issues, contact the development team or create an issue on GitHub.
