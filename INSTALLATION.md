# Seva Parivartan - Installation Guide

This guide will help you set up the complete Seva Parivartan application on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **MongoDB 7.0+** - [Download here](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **Redis 7.0+** - [Download here](https://redis.io/download) or use Redis Cloud
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Quick Installation

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/seva-parivartan.git
   cd seva-parivartan
   ```

2. **Start all services with Docker**
   ```bash
   cd backend
   docker-compose up -d
   ```

3. **Install frontend dependencies**
   ```bash
   cd ..
   npm install
   ```

4. **Start the frontend**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/health

### Option 2: Manual Setup

#### 1. Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```

4. **Edit the .env file** with your configuration:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/seva-parivartan
   REDIS_URL=redis://localhost:6379
   
   # JWT Secrets (change these in production)
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_REFRESH_SECRET=your-refresh-secret-key-here
   
   # Email Configuration (optional for development)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   
   # SMS Configuration (optional for development)
   TWILIO_ACCOUNT_SID=your-twilio-account-sid
   TWILIO_AUTH_TOKEN=your-twilio-auth-token
   TWILIO_PHONE_NUMBER=+1234567890
   
   # Payment Configuration (optional for development)
   RAZORPAY_KEY_ID=your-razorpay-key-id
   RAZORPAY_KEY_SECRET=your-razorpay-key-secret
   ```

5. **Start MongoDB and Redis**
   ```bash
   # Start MongoDB (if installed locally)
   mongod
   
   # Start Redis (if installed locally)
   redis-server
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```

#### 2. Frontend Setup

1. **Navigate to project root**
   ```bash
   cd ..
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1" > .env.local
   echo "NEXT_PUBLIC_SOCKET_URL=http://localhost:5000" >> .env.local
   ```

4. **Start the frontend**
   ```bash
   npm run dev
   ```

## 🔧 Configuration

### Database Setup

#### MongoDB Atlas (Recommended for Production)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in your `.env` file

#### Local MongoDB
1. Install MongoDB locally
2. Start the MongoDB service
3. Use `mongodb://localhost:27017/seva-parivartan` as your URI

### Redis Setup

#### Redis Cloud (Recommended for Production)
1. Create a free account at [Redis Cloud](https://redis.com/redis-enterprise-cloud/overview/)
2. Create a new database
3. Get your connection string
4. Update `REDIS_URL` in your `.env` file

#### Local Redis
1. Install Redis locally
2. Start the Redis service
3. Use `redis://localhost:6379` as your URL

### Email Configuration (Optional)

For email functionality, configure SMTP settings:

1. **Gmail Setup**
   - Enable 2-factor authentication
   - Generate an app password
   - Use your Gmail credentials in the `.env` file

2. **Other SMTP Providers**
   - Update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS` accordingly

### SMS Configuration (Optional)

For SMS functionality, configure Twilio:

1. Create a Twilio account
2. Get your Account SID and Auth Token
3. Purchase a phone number
4. Update the Twilio settings in your `.env` file

## 🧪 Testing the Installation

### 1. Backend Health Check
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "status": "success",
  "message": "Seva Parivartan API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

### 2. Frontend Access
Open http://localhost:3000 in your browser. You should see the Seva Parivartan landing page.

### 3. API Endpoints Test
```bash
# Test registration endpoint
curl -X POST http://localhost:5000/api/v1/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "type": "email"}'
```

## 🐛 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Make sure MongoDB is running and the connection string is correct.

#### 2. Redis Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:6379
```
**Solution**: Make sure Redis is running and the connection string is correct.

#### 3. Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**: Change the PORT in your `.env` file or kill the process using the port.

#### 4. Frontend Build Errors
```
Module not found: Can't resolve 'xyz'
```
**Solution**: Run `npm install` to ensure all dependencies are installed.

### Logs and Debugging

#### Backend Logs
```bash
cd backend
npm run dev
# Check console output for errors
```

#### Frontend Logs
```bash
npm run dev
# Check browser console for errors
```

#### Docker Logs
```bash
cd backend
docker-compose logs -f
```

## 📱 Development Workflow

### 1. Making Changes
1. Make your changes to the code
2. The frontend will hot-reload automatically
3. The backend will restart automatically (if using nodemon)

### 2. Database Changes
1. Update the models in `backend/src/models/`
2. The changes will be applied automatically in development

### 3. API Testing
Use tools like Postman or curl to test API endpoints:
```bash
# Example: Get user profile
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:5000/api/v1/auth/me
```

## 🚀 Production Deployment

### Frontend (Vercel)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Backend (AWS/GCP/Azure)
1. Build Docker image
2. Push to container registry
3. Deploy using container service
4. Set up load balancer and SSL

### Database (Cloud)
1. Use MongoDB Atlas for database
2. Use Redis Cloud for caching
3. Configure connection strings in production environment

## 📞 Support

If you encounter any issues:

1. Check the [GitHub Issues](https://github.com/your-username/seva-parivartan/issues)
2. Read the [Documentation](README.md)
3. Contact support: support@sevaparivartan.gov.in

## 🎉 Success!

If everything is working correctly, you should see:
- ✅ Backend API running on port 5000
- ✅ Frontend application running on port 3000
- ✅ Database connections established
- ✅ All health checks passing

You're now ready to start developing with Seva Parivartan! 🚀
