# 🔧 FixMate – Home Service Management Platform

FixMate is a home service management platform that connects customers with skilled technicians. Customers can explore services, request repairs, track bookings, and make secure online payments.

Technicians can publish services and manage customer bookings, while administrators manage users, approve services, and monitor platform activities.

## ✨ Features

### 👤 Authentication & Security
- Customer and Technician registration
- Secure sign-in and sign-out
- Better Auth authentication
- JWT-based API authentication
- Role-based access control
- Protected backend routes

### 🏠 Public Website
- Responsive homepage
- Featured services
- Browse all available services
- Service details page
- Search and filtering
- Custom loading experience
- Custom 404 page

### 🛠️ Technician Features
- Create and manage services
- Upload service images
- Edit and delete services
- Manage booking requests
- Accept or reject bookings
- Update booking status
- View dashboard statistics

### 👨‍💼 Admin Features
- Admin dashboard
- Manage users
- Update user roles
- Approve or reject services
- Manage all bookings
- View transactions
- Monitor platform revenue

### 📅 Customer Features
- Browse approved services
- Submit repair requests
- View personal bookings
- Cancel eligible bookings
- Track booking status
- View payment history

### 💳 Payment System
- Stripe Checkout integration
- Secure payment verification
- Payment status management
- Duplicate payment prevention
- Stripe webhook integration

### 👤 Profile Management
- View and update profile
- Update name and phone
- Update area and bio
- Upload profile images using ImgBB

## 🧰 Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Better Auth
- JWT

### Third-Party Services
- Stripe – Online payments
- ImgBB – Image hosting

## 📁 Project Structure

The project contains separate frontend and backend applications.

```text
FixMate/
├── FixMate-Client-site/
│   ├── src/
│   │   └── app/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── FixMate-Server-site/
    ├── src/
    ├── package.json
    └── ...
```

*Note: Update this structure if your actual folder organization is different.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Frontend Setup

```bash
cd FixMate-Client-site
npm install
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=YOUR_BACKEND_API_URL
```

Add any additional environment variables required by your frontend configuration.

Start the frontend:

```bash
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd FixMate-Server-site
npm install
```

Create a `.env` file and configure your actual environment variables:

```env
PORT=5000
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
DB_NAME=YOUR_DATABASE_NAME

AUTH_URL=YOUR_AUTH_URL
JWT_ISSUER=YOUR_JWT_ISSUER
JWT_AUDIENCE=YOUR_JWT_AUDIENCE

IMGBB_API_KEY=YOUR_IMGBB_API_KEY

STRIPE_SECRET_KEY=YOUR_STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=YOUR_STRIPE_WEBHOOK_SECRET
```

Add any other environment variables required by your backend code.

Start the backend using the script defined in your `package.json`.

## 🔐 Security Notes

- Never commit `.env` or `.env.local` files.
- Never expose Stripe secret keys.
- Keep JWT and authentication secrets private.
- Validate user roles on the backend.
- Protect private API endpoints.
- Verify Stripe payments on the server.

## 🔄 Main Service Workflow

1. A Technician creates a service.
2. The service is submitted for Admin approval.
3. Admin approves or rejects the service.
4. Customers can browse approved and available services.
5. Customers submit repair requests.
6. The assigned Technician manages the booking.
7. The Technician completes the service.
8. Customers can pay through Stripe.
9. The system updates the payment status after successful verification.

## 🌐 Live Demo

- **Frontend:** YOUR_FRONTEND_LIVE_URL
- **Backend:** YOUR_BACKEND_LIVE_URL
- **GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

## 👨‍💻 Developer

**Name:** Sami Hasan

**Role:** Web Developer

- GitHub: [mdhojaifa2004-collab](https://github.com/mdhojaifa2004-collab)
- LinkedIn: [Sami Hasan](https://www.linkedin.com/in/sami-hasan-hojaifa-020360367/)

## 📌 Project Information

- **Project:** FixMate
- **Assignment:** Assignment 9
- **Category:** 006
- **Purpose:** Home Service Management Platform

---

Made with ❤️ by Sami Hasan.