# AVQAS

AVQAS is a comprehensive IoT management platform for monitoring and managing sensor devices, maintenance schedules, and location-based data. Built with modern web technologies, it provides both administrative and user-facing interfaces for efficient device fleet management.

## Features

### Admin Dashboard
- **User Management**: Create, update, and manage user accounts
- **Device Fleet**: Monitor and manage IoT devices across locations
- **Location Management**: Organize devices by geographical locations
- **System Monitoring**: Real-time monitoring of device status and metrics
- **Records & Reports**: Access historical data and generate reports
- **Model Registry**: Manage device models and configurations

### User Dashboard
- **Sensor Monitoring**: Real-time sensor data visualization
- **Maintenance Scheduling**: Schedule and track maintenance activities
- **Location Views**: View devices organized by location
- **Notifications**: Receive alerts and system notifications
- **Reports**: Generate and view custom reports
- **Settings**: Personalize account and preferences

## Tech Stack

### Frontend
- **React 19** - UI framework
- **React Router** - Navigation and routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn package manager

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd sincity
```

### 2. Install frontend dependencies
```bash
npm install
```

### 3. Install backend dependencies
```bash
cd server
npm install
```

### 4. Configure environment variables
Create a `.env` file in the `server` directory:
```bash
cd server
cp .env.example .env
```

Edit the `.env` file with your configuration:
```env
DB_USER=postgres
DB_HOST=localhost
DB_PASSWORD=your_password
DB_NAME=sincity
DB_PORT=5432
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

### 5. Set up the database
```bash
cd server
node setupDb.js
```

## Running the Application

### Development Mode

**Start the backend server:**
```bash
cd server
npm run dev
```
Server will run on `http://localhost:5000`

**Start the frontend (in a new terminal):**
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

### Production Build

**Build the frontend:**
```bash
npm run build
```

**Start the production server:**
```bash
cd server
npm start
```

## Project Structure

```
sincity/
├── src/                    # Frontend source
│   ├── components/         # React components
│   │   ├── dashboard/      # Dashboard components
│   │   ├── layout/         # Layout components
│   │   └── ui/             # UI components
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin pages
│   │   ├── auth/           # Authentication pages
│   │   └── user/           # User pages
│   ├── lib/                # Utilities and stores
│   └── assets/             # Static assets
├── server/                 # Backend source
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── data.js         # Data routes
│   │   ├── locations.js    # Location routes
│   │   ├── maintenance.js  # Maintenance routes
│   │   ├── notifications.js# Notification routes
│   │   └── schedules.js    # Schedule routes
│   ├── uploads/            # User uploads (avatars, etc.)
│   ├── db.js               # Database connection
│   ├── schema.sql          # Database schema
│   └── index.js            # Server entry point
├── legacy/                 # Legacy code (deprecated)
└── public/                 # Public static files
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Data Management
- `GET /api/data/sensors` - Get sensor data
- `GET /api/data/records` - Get historical records
- `POST /api/data/sensors` - Add sensor data

### Locations
- `GET /api/locations` - Get all locations
- `POST /api/locations` - Create location
- `PUT /api/locations/:id` - Update location
- `DELETE /api/locations/:id` - Delete location

### Maintenance
- `GET /api/maintenance` - Get maintenance schedules
- `POST /api/maintenance` - Create maintenance task
- `PUT /api/maintenance/:id` - Update maintenance task

### Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications/mark-read` - Mark as read

## Database Schema

The application uses PostgreSQL with the following main tables:
- `users` - User accounts and profiles
- `sensors` - IoT sensor devices
- `locations` - Geographical locations
- `maintenance` - Maintenance schedules
- `notifications` - User notifications
- `sensor_data` - Time-series sensor readings

For complete schema, see `server/schema.sql`

## Authentication

The application uses JWT (JSON Web Tokens) for authentication:
1. Users register or login with credentials
2. Server returns JWT token
3. Token is stored in localStorage
4. Token is sent in Authorization header for protected routes

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software. All rights reserved.

## Support

For support and questions, please contact the development team.

---

**Note**: This application is under active development. Features and documentation are subject to change.

