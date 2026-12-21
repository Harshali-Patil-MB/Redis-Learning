
# Redis Learning

A simple healthcare backend project built to learn Redis caching and OTP verification with Node.js and PostgreSQL.

## Tech Stack
- Node.js
- Express.js
- PostgreSQL
- TypeORM
- Redis
- Docker

## Features
- Create and update patient APIs
- Fetch patient data using Redis Cache-Aside
- Cache invalidation after patient updates
- OTP generation and verification using Redis
- Automatic OTP expiry

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure `.env`
```env
PORT=3005
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=redis_learning
REDIS_URL=redis://localhost:6380
```

### 3. Start Redis
```bash
docker start my-redis
```

### 4. Start the server
```bash
node index1.js
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/patients` | Create patient |
| PUT | `/patients/:id` | Update patient |
| GET | `/patients/:id` | Get patient |
| POST | `/patients/:id/generate-otp` | Generate OTP |
| POST | `/patients/:id/verify-otp` | Verify OTP |

## Redis Usage
- Patient cache: 300 seconds
- OTP expiry: 60 seconds
- Cache invalidation after patient updates

## Note
This is a learning project using dummy patient data. Not intended for production use.
