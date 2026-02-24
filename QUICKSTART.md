# AVQAS Quick Start Guide

This guide will help you get AVQAS running on your local machine in under 5 minutes.

## Step 1: Prerequisites Check

Make sure you have installed:
- ✅ Node.js 16+ ([Download](https://nodejs.org/))
- ✅ PostgreSQL 12+ ([Download](https://www.postgresql.org/download/))
- ✅ Git ([Download](https://git-scm.com/))

Verify installations:
```bash
node --version
npm --version
psql --version
```

## Step 2: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd sincity

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

## Step 3: Database Setup

```bash
# Create database (using psql)
psql -U postgres
CREATE DATABASE sincity;
\q

# Or use createdb command
createdb -U postgres sincity
```

## Step 4: Configure Environment

```bash
# Copy environment template
cd server
cp .env.example .env

# Edit .env file with your settings
# At minimum, update DB_PASSWORD and JWT_SECRET
```

**Windows (PowerShell):**
```powershell
cd server
Copy-Item .env.example .env
notepad .env
```

## Step 5: Initialize Database

```bash
cd server
node setupDb.js
# You should see: "Database setup complete!"
cd ..
```

## Step 6: Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server running at http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
# App running at http://localhost:5173
```

## Step 7: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

### Default Admin Account
If you need to create an admin account, use the reset script:
```bash
cd server
node reset-admin.js
```

## Common Issues

### Port Already in Use
```bash
# Windows - Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

### Database Connection Failed
- Check PostgreSQL is running
- Verify credentials in `.env`
- Ensure database `sincity` exists

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

cd server
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- 📖 Read the full [README.md](README.md)
- 🔧 Review [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- 🤝 Check [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- 🔒 See [SECURITY.md](SECURITY.md) for security best practices

## Need Help?

- Create an issue on GitHub
- Check existing issues for solutions
- Contact the development team

---

**Happy coding! 🚀**
