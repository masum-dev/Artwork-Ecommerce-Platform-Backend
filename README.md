# Artwork Ecommerce Platform - Backend

This repository contains the Node.js/Express backend for the Artwork Ecommerce Platform. It provides a RESTful API for handling users, products, orders, shopping cart, reviews, payments, and an admin dashboard.

## 🚀 Technologies

- **Server:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), bcrypt (password hashing), Google OAuth
- **Payments:** Stripe API
- **File Storage:** Cloudinary (via Multer)
- **Emails/Invoices:** Nodemailer, PDFKit
- **Security:** Helmet, Express Rate Limit, Cors

## 📁 Project Structure

- `api/` - Vercel serverless entry point.
- `src/config/` - DB grouping, Nodemailer, Stripe configurations.
- `src/controllers/` - Route logic (Auth, Products, Cart, Orders, Admin, Blogs).
- `src/middlewares/` - Auth guard (`protect`, `admin`), error handler, upload handler (`multer`), request validation.
- `src/models/` - Mongoose schemas (User, Product, Order, etc.).
- `src/routes/` - Express route definitions.
- `src/scripts/` - Database seeding & admin verification scripts.
- `src/services/` - External services (`mailService`).
- `src/utils/` - Helpers (Token generation, Cloudinary uploader, Invoice Generator).

## 🛠️ Installation & Setup

### 1. Prerequisites

- Node.js (v18+ recommended)
- MongoDB account (Atlas or Local)
- Stripe Account (for payment gateway)
- Cloudinary Account (for image uploads)
- Gmail/SMTP Account (for sending transactional emails)

### 2. Clone and install dependencies

```bash
git clone <your-repo-url>
cd Artwork-Ecommerce-Platform-Backend
npm install
```

### 3. Environment Variables

Create a `.env` file in the root of the project and provide the following variable values:

```env
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.exmpl.mongodb.net/artwork-ecommerce?appName=Cluster0

# Authentication & Admin Setup
JWT_SECRET=your_super_secret_jwt_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password
GOOGLE_CLIENT_ID=your_google_oauth_client_id

# Cloudinary (Image Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe Payments
STRIPE_SECRET_KEY=sk_test_your_secret_key...
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret...

# Email configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## ⚙️ Available Scripts

Run these scripts from the root directory using `npm run <script>`.

| Command         | Description                                                                          |
| --------------- | ------------------------------------------------------------------------------------ |
| `npm run start` | Starts the production server (`node src/server.js`).                                 |
| `npm run dev`   | Starts the development server using `nodemon` with auto-reloading.                   |
| `npm run seed`  | Populates the database with default admin, test users, sample products, and reviews. |

## 🗄️ Database Seeding

To quickly populate your store, make sure your MongoDB instance is running, and your `.env` contains the correct `MONGO_URI` (ensure your database name is present, e.g., `/artwork-ecommerce`).

```bash
# Inject mock data
npm run seed
```

## 🛠️ Individual Scripts (`src/scripts/`)

In addition to the main seeder, there are specific utility scripts you can run independently using `node`:

- `node src/scripts/createAdmin.js` - Programmatically creates the Super Admin using credentials specified in the `.env` file (`ADMIN_EMAIL` and `ADMIN_PASSWORD`).
- `node src/scripts/verifyAdmin.js` - Use this script to check the authentication and specific roles attached to your admin or users without needing postman.
- `node src/scripts/seedBlogs.js` - Populates the database specifically with mock Blog posts.
- `node src/scripts/seedContacts.js` - Injects mock customer support/contact form submissions.

## ☁️ Deployment (Vercel)

This application is ready to be deployed to Vercel as a Serverless function.
A `vercel.json` config and `api/index.js` entry point are provided.

1. Connect your GitHub repository to Vercel.
2. In the Vercel dashboard, override the framework preset to "Other".
3. Add all your Environment Variables from your `.env` file.
4. Deploy!
