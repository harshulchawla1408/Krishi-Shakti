# 🌾 Krishi Shakti – Fertilizer & Agricultural Management Platform

**Krishi Shakti** is a full-stack agriculture-focused digital platform designed to modernize fertilizer distribution, farmer education, and administrative management.

This project simulates a **national-level fertilizer company system** and combines **e-commerce, government awareness, and enterprise employee management** into one unified web application.

---

## 🚀 Tech Stack

### 🎨 Frontend

* React + Vite
* TypeScript
* Tailwind CSS
* shadcn/ui
* Framer Motion (animations)

### 🗄 Backend, Database & Auth

* **Supabase**

  * PostgreSQL Database
  * Authentication (JWT-based)
  * Row Level Security (RLS)
  * File Storage (product & employee images)

---

## 🔐 Authentication & Role System

Supabase Auth manages secure login and session handling.

| Role         | Permissions                                   |
| ------------ | --------------------------------------------- |
| **User**     | Browse fertilizers, add to cart, place orders |
| **Employee** | View their own employee profile               |
| **Admin**    | Manage products, users, employees, and orders |

Protected routes are enforced on the frontend and secured using Supabase Row Level Security.

---

## 🛒 Core Features

### 🌟 Public Platform

* National-themed homepage 🇮🇳
* About Krishi Shakti
* Farmer guidance & crop tips
* Government schemes information
* Contact page with Google Maps embed

### 🧪 Fertilizer E-Commerce

* Product catalog with filtering
* Product details with usage info
* Add to cart functionality
* Checkout system
* Cash on Delivery (COD)
* Dummy online payment simulation

### 👤 User Dashboard

* Profile management
* View and track orders
* Saved addresses

### 🧑‍💼 Admin Dashboard

* Product management (Add/Edit/Delete)
* Order management
* User role management
* Employee management system

### 🏢 Employee Management System

Admins can convert users into employees and manage staff records:

* Department
* Designation
* Salary
* Joining date
* Employment status
* Profile photo upload

Employees can log in and view only their own professional profile.

---

## 🗂 Project Structure

```
krishi-shakti/
│
├── public/
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── admin/           # Admin dashboard components
│   │   ├── layout/          # Navbar, Footer, Layout wrappers
│   │   ├── ui/              # Reusable UI components
│   │   ├── AnimatedCounter.tsx
│   │   ├── NavLinks.tsx
│   │   ├── ScrollAnimate.tsx
│   │   └── ScrollToTop.tsx
│   │
│   ├── contexts/            # Authentication & global state
│   ├── data/                # Static content and constants
│   ├── hooks/               # Custom React hooks
│   ├── integrations/
│   │   └── supabase/        # Supabase client configuration
│   │
│   ├── lib/                 # Utility functions
│   ├── pages/               # Application pages (routes)
│   ├── test/                # Testing setup
│   │   ├── example.test.ts
│   │   └── setup.ts
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
│
├── supabase/
│   ├── migrations/          # Database schema migrations
│   └── config.toml
│
├── .env                     # Environment variables
└── package.json
```

---

## ⚙️ Supabase Setup

1. Create a project at **[https://supabase.com](https://supabase.com)**
2. Copy your **Project URL** and **Anon Public Key**
3. Add them to your `.env` file:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

4. Run the SQL migrations inside:

```
supabase/migrations
```

5. Enable **Row Level Security (RLS)** and create policies:

   * Users can access their own data
   * Admins can manage all data

---

## 💻 Running the Project Locally

```bash
npm install
npm run dev
```

App runs at:

```
http://localhost:5173
```

---

## 🌍 Deployment

You can deploy easily using:

* Lovable Publish
* Vercel
* Netlify

---

## 🎯 Project Goals

Krishi Shakti demonstrates:

✔ Agriculture + E-commerce integration

✔ Role-based authentication

✔ Admin enterprise dashboard

✔ Employee management system

✔ National-themed modern UI

✔ Full-stack architecture using Supabase

---

## 📌 Vision

Krishi Shakti is built as a concept platform to support **digital agriculture transformation** by empowering farmers, improving fertilizer accessibility, and modernizing agri-enterprise management.

---

**Made with technology, inspired by agriculture.** 🌱
