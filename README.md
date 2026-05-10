# Subscription Tracker API

A production-ready Subscription Management System API built with the MERN stack (Node.js, Express, MongoDB). This project helps users track their various subscriptions (like Netflix, Spotify, etc.) and receive automated email reminders before they renew.

## 🚀 Key Features

- **User Authentication**: Secure signup and login using JWT and Bcryptjs.
- **Subscription Management**: Full CRUD operations for tracking subscriptions with automated status updates.
- **Automated Reminders**: Intelligent background workflows to send email notifications 7, 5, 2, and 1 days before a subscription expires.
- **Advanced Security**: Integrated with **Arcjet** for rate limiting and bot protection.
- **Workflow Automation**: Uses **Upstash Workflow** for reliable, long-running background tasks.
- **Error Handling**: Centralized middleware for robust error reporting.
- **Database Transactions**: Atomic operations for user registration to ensure data integrity.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Security**: Arcjet (Rate Limiting, Bot Detection)
- **Workflows**: Upstash (QStash)
- **Email**: Nodemailer
- **Authentication**: JSON Web Tokens (JWT), Bcryptjs
- **Validation**: Mongoose Schema Validation

## 📂 Project Structure

```text
├── config/             # Configuration files (Arcjet, DB, Email, Upstash)
├── controllers/        # Business logic for each route
├── database/           # Database connection logic
├── middlewares/        # Custom middlewares (Auth, Arcjet, Error handling)
├── models/             # Mongoose schemas (User, Subscription)
├── routes/             # API endpoint definitions
├── utils/              # Helper functions (Email sending, etc.)
├── app.js              # Entry point of the application
└── package.json        # Project dependencies and scripts
```

## ⚙️ Prerequisites

You will need to set up the following environment variables in a `.env.development.local` file:

```env
PORT=5500
NODE_ENV=development
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
ARCJET_ENV=development
ARCJET_KEY=your_arcjet_key
QSTASH_URL=your_upstash_qstash_url
QSTASH_TOKEN=your_upstash_qstash_token
EMAIL_PASSWORD=your_email_app_password
```

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Rizwan2005khan/Subsribtion-Tracker.git
   cd Subsribtion-Tracker
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the application**:
   - For development:
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```

## 🔌 API Endpoints

### Auth
- `POST /api/v1/auth/sign-up` - Register a new user
- `POST /api/v1/auth/sign-in` - Login a user

### Subscriptions
- `POST /api/v1/subscriptions` - Create a new subscription (Requires Auth)
- `GET /api/v1/subscriptions/user/:id` - Get all subscriptions for a specific user (Requires Auth)
- `GET /api/v1/subscriptions` - List all subscriptions (Placeholder)
- `GET /api/v1/subscriptions/:id` - Get subscription details (Placeholder)

### Workflows
- `POST /api/v1/workflows/subscription/reminder` - Trigger subscription renewal reminders

## 🛡️ Security

This API is protected by **Arcjet**, which provides:
- **Rate Limiting**: Prevents abuse by limiting the number of requests.
- **Bot Detection**: Filters out malicious automated traffic.

## 📧 Email Notifications

Reminders are sent via **Nodemailer**. Make sure to configure a valid email service and an app-specific password in your environment variables.

---

Made with ❤️ by [Rizwan Ullah](https://github.com/Rizwan2005khan)
