# 🚀 Quick Start Guide - Industrial-Level Seva Parivartan

## Prerequisites Installation

```bash
# Install Winston for logging (required)
cd backend
npm install winston

# Install all other dependencies
npm install
cd ..
npm install
```

## Environment Setup

### Backend (.env)
```bash
cd backend
cp env.example .env
```

Edit `backend/.env`:
```env
# Add logging configuration
LOG_LEVEL=info

# Other required variables are already in env.example
```

### Frontend (.env.local)
```bash
cp .env.local.example .env.local  # Create if doesn't exist
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

## Start Services

### Option 1: Docker (Recommended)
```bash
cd backend
docker-compose up -d
```

### Option 2: Manual
```bash
# Terminal 1: MongoDB
mongod

# Terminal 2: Redis
redis-server

# Terminal 3: Backend
cd backend
npm run dev

# Terminal 4: Frontend
npm run dev
```

## Verify Installation

1. **Backend Health Check**
   ```bash
   curl http://localhost:5000/health
   ```

2. **Frontend**
   Open http://localhost:3000

3. **Check Logs**
   ```bash
   # Backend logs
   tail -f backend/logs/combined.log
   
   # Error logs
   tail -f backend/logs/error.log
   ```

## Key Features Available

### Backend
- ✅ Professional logging (Winston)
- ✅ Health monitoring (`/health`, `/health/liveness`, `/health/readiness`)
- ✅ Rate limiting (API, auth, OTP, payment)
- ✅ Input validation (Joi schemas)
- ✅ Error handling (Custom error classes)
- ✅ Caching (Redis)
- ✅ Standardized API responses

### Frontend
- ✅ Error boundaries
- ✅ API integration
- ✅ Real-time updates ready

## Testing

```bash
cd backend
npm test
npm test -- --coverage
```

## Production Deployment

1. Set `NODE_ENV=production`
2. Configure production environment variables
3. Build frontend: `npm run build`
4. Build backend: `cd backend && npm run build`
5. Use Docker for deployment: `docker-compose -f docker-compose.prod.yml up -d`

## Troubleshooting

### Logs Not Appearing
- Check `backend/logs/` directory exists
- Verify Winston is installed: `npm list winston`
- Check `LOG_LEVEL` in `.env`

### Health Check Failing
- Verify MongoDB is running
- Verify Redis is running
- Check connection strings in `.env`

### Rate Limiting Issues
- Adjust `RATE_LIMIT_MAX_REQUESTS` in `.env`
- Check rate limit logs in Winston

## Next Steps

1. Review `INDUSTRIAL_IMPROVEMENTS.md` for detailed documentation
2. Review `PROJECT_STATUS.md` for project overview
3. Set up monitoring (optional)
4. Configure production environment
5. Deploy!

---

**Status**: ✅ Industrial-Level Ready
**Version**: 2.0


